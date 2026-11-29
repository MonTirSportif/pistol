/* TriggerPressure en direct : capteur Bluetooth ou simulation, réglages, courbes, séance */
(function(){
'use strict';
var C=window.TPCore;if(!C||!document.getElementById('tpd'))return;
var $=function(id){return document.getElementById(id)};
var NOMS=C.CAPTEURS.map(function(c){return c[0]});
var COUL={index:'#e5473d',paume:'#7656d6',majeur:'#2c6fb7',annulaire:'#12938a',auriculaire:'#8a5f00'};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fr(v,d){if(v==null||isNaN(v))return '—';return Number(v).toFixed(d==null?0:d).replace('.',',').replace('-','−')}
function get(k,d){try{var x=localStorage.getItem(k);return x?JSON.parse(x):d}catch(e){return d}}
function set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}

/* ---------- Réglages enregistrés ---------- */
var cal=get('tp-calib',{});NOMS.forEach(function(n){if(!cal[n])cal[n]={g0:0,k:C.CAL_DEFAUT.k,n:C.CAL_DEFAUT.n,pts:[]}});
var bras=get('tp-bras',null)||C.BRAS_DEFAUT;
var P=Object.assign(C.defaults(),get('tp-params',{}));
var FREQ=+get('tp-freq',200)||200;

/* ---------- État ---------- */
var mode=null,capteur=null,simTimer=null,sim=null,fusion=null;
var live=[],LIVE_S=10;          /* échantillons convertis des 10 dernières secondes */
var lastG=[0,0,0,0,0],lastAcc=[0,0,1];
var collect=null;               /* collecte en cours pour tare / étalonnage / bras */
var rec=null;                   /* séance en cours */
var nbSec=0,freqMes=0,secT=performance.now();

function onConv(s){
  live.push(s);
  var lim=s.t-LIVE_S-0.5;while(live.length&&live[0].t<lim)live.shift();
  nbSec++;
  if(rec){if(rec.t0===null)rec.t0=s.t;var d=rec.d;d.t.push(s.t-rec.t0);NOMS.forEach(function(n){d[n].push(s[n])});d.angle_brut.push(s.angle)}
}
function onRaw(t,raw,acc,gyr){
  var G=raw.map(C.conductance);lastG=G;lastAcc=acc;
  if(collect){collect.n++;for(var i=0;i<5;i++)collect.g[i]+=G[i];for(i=0;i<3;i++)collect.a[i]+=acc[i];if(collect.n>=collect.target)finishCollect()}
  var s={t:t,angle:fusion.step(t,acc,gyr)};
  NOMS.forEach(function(n,i){s[n]=C.grams(G[i],cal[n])});
  onConv(s);
}
function startCollect(sec,cb){
  if(mode!=='ble'){toast('Branchez d’abord le capteur : ce réglage n’a pas de sens en simulation.',true);return false}
  collect={n:0,target:Math.max(20,Math.round(sec*(freqMes||FREQ))),g:[0,0,0,0,0],a:[0,0,0],cb:cb};return true;
}
function finishCollect(){var c=collect;collect=null;var n=c.n;c.cb(c.g.map(function(x){return x/n}),c.a.map(function(x){return x/n}))}

/* ---------- Connexion ---------- */
function status(){
  var on=!!mode;
  $('tpd-state').innerHTML=on?(mode==='sim'?'<span class="dot sim"></span>Simulation en cours':'<span class="dot on"></span>Connecté à <b>'+esc(capteur&&capteur.nom||'TriggerPressure')+'</b>'):'<span class="dot"></span>Pas de capteur connecté';
  $('tpd-connect').hidden=on;$('tpd-sim').hidden=on;$('tpd-stop').hidden=!on;
  $('tpd-live').hidden=!on;$('tpd-rec').disabled=!on;
  document.querySelectorAll('.tpd-ble').forEach(function(b){b.disabled=mode!=='ble'});
  $('tpd-simnote').hidden=mode!=='sim';
}
$('tpd-connect').addEventListener('click',function(){
  if(!C.bluetoothOk()){toast('Ce navigateur ne gère pas le Bluetooth web. Utilisez Chrome ou Edge sur ordinateur ou Android (sur iPhone : l’application Bluefy).',true);return}
  capteur=new C.Capteur();fusion=new C.Fusion(bras);live=[];
  capteur.onSample=onRaw;
  capteur.onBattery=function(p){$('tpd-batt').textContent=p+' %'};
  capteur.onDisconnect=function(){if(mode==='ble'){toast('Capteur déconnecté.',true);stopAll()}};
  toast('Recherche du capteur…');
  capteur.connecter(FREQ).then(function(nom){capteur.nom=nom;mode='ble';status();toast('')}).catch(function(e){
    capteur=null;toast(e&&e.name==='NotFoundError'?'Aucun capteur choisi.':'Connexion impossible : vérifiez que le capteur est allumé et à portée.',true)});
});
$('tpd-sim').addEventListener('click',function(){
  sim=new C.Simulateur(100);live=[];mode='sim';var base=performance.now()/1000,tt=0;
  simTimer=setInterval(function(){var now=performance.now()/1000-base;while(tt<now){var s=sim.ech();tt=s.t;onConv(s)}},20);
  $('tpd-batt').textContent='—';status();toast('');
});
function stopAll(){
  if(rec)stopRec();
  if(simTimer){clearInterval(simTimer);simTimer=null}
  if(capteur&&mode==='ble'){var c=capteur;capteur=null;mode=null;c.deconnecter()}
  mode=null;collect=null;status();
}
$('tpd-stop').addEventListener('click',stopAll);

/* ---------- Message ---------- */
var tt0;function toast(t,warn){var m=$('tpd-msg');m.textContent=t||'';m.className='note'+(warn?' warn':'');clearTimeout(tt0);if(t&&!warn&&!/…$/.test(t))tt0=setTimeout(function(){m.textContent=''},5000)}

/* ---------- Tare ---------- */
$('tpd-tare').addEventListener('click',function(){
  if(startCollect(1.5,function(G){NOMS.forEach(function(n,i){cal[n].g0=G[i]});set('tp-calib',cal);drawCal();toast('Zéro fait pour les 5 capteurs.')}))toast('Zéro en cours : ne touchez pas les capteurs…');
});

/* ---------- Étalonnage ---------- */
var selCap=$('tpd-cap');
selCap.innerHTML=C.CAPTEURS.map(function(c){return '<option value="'+c[0]+'">'+c[1]+'</option>'}).join('');
function drawCal(){
  var n=selCap.value,c=cal[n];
  $('tpd-pts').innerHTML=c.pts.length?c.pts.map(function(p,i){return '<li>'+fr(p[1])+' g <small>(mesure '+fr(p[0],1)+' µS)</small> <button type="button" class="lnk" data-del="'+i+'">retirer</button></li>'}).join(''):'<li class="note" style="list-style:none">Aucun point : conversion approchée, non étalonnée.</li>';
  $('tpd-calstate').innerHTML=C.CAPTEURS.map(function(x){var k=cal[x[0]];return '<span class="chip">'+x[1]+' : <b>'+(k.pts.length?k.pts.length+' point'+(k.pts.length>1?'s':''):'non étalonné')+'</b></span>'}).join('');
}
selCap.addEventListener('change',drawCal);
$('tpd-pts').addEventListener('click',function(e){var b=e.target.closest('[data-del]');if(!b)return;var c=cal[selCap.value];c.pts.splice(+b.dataset.del,1);C.fit(c);set('tp-calib',cal);drawCal()});
$('tpd-addpt').addEventListener('click',function(){
  var w=parseFloat(String($('tpd-poids').value).replace(',','.'));if(!(w>0)){$('tpd-poids').focus();toast('Indiquez le poids posé, en grammes.',true);return}
  var n=selCap.value,i=NOMS.indexOf(n);
  if(startCollect(1.5,function(G){var c=cal[n],d=G[i]-c.g0;if(d<=0.5){toast('Le capteur ne réagit presque pas : vérifiez que le poids appuie bien sur la pastille.',true);return}c.pts.push([d,w]);c.pts.sort(function(a,b){return a[0]-b[0]});C.fit(c);set('tp-calib',cal);drawCal();toast('Point ajouté : '+fr(w)+' g.')}))toast('Mesure en cours : laissez le poids immobile…');
});
$('tpd-reset').addEventListener('click',function(){var c=cal[selCap.value];c.pts=[];C.fit(c);set('tp-calib',cal);drawCal()});

/* ---------- Bras ---------- */
var pose1=null;
$('tpd-b1').addEventListener('click',function(){if(startCollect(1,function(G,a){pose1=a;$('tpd-b2').disabled=false;toast('Position 1 enregistrée. Baissez le bras, détendu, puis touchez « 2 ».')}))toast('Gardez le bras à l’horizontale…')});
$('tpd-b2').addEventListener('click',function(){if(!pose1)return;if(startCollect(1,function(G,a){var b=C.brasDepuisPoses(pose1,a);if(!b){toast('Pas assez de différence entre les deux positions : baissez davantage le bras et recommencez.',true);return}bras=b;set('tp-bras',bras);if(fusion)fusion=new C.Fusion(bras);pose1=null;$('tpd-b2').disabled=true;drawBras();toast('Réglage du bras enregistré.')}))toast('Gardez le bras baissé…')});
$('tpd-b0').addEventListener('click',function(){bras=C.BRAS_DEFAUT;try{localStorage.removeItem('tp-bras')}catch(e){}if(fusion)fusion=new C.Fusion(bras);drawBras()});
function drawBras(){$('tpd-brasstate').textContent=bras===C.BRAS_DEFAUT||!get('tp-bras',null)?'Réglage par défaut (canon le long de l’axe X de la carte).':'Réglé : axe du canon ('+bras.B.map(function(v){return fr(v,2)}).join(' ; ')+').'}

/* ---------- Paramètres ---------- */
function drawParams(){
  $('tpd-params').innerHTML=C.PARAMS.map(function(p){return '<label title="'+esc(p[3])+'"><span>'+esc(p[3])+'</span><span class="pv"><input type="text" inputmode="decimal" data-p="'+p[0]+'" value="'+fr(P[p[0]],p[1]%1?2:0)+'"> '+esc(p[2])+'</span></label>'}).join('');
}
$('tpd-params').addEventListener('change',function(e){var i=e.target.closest('[data-p]');if(!i)return;var v=parseFloat(String(i.value).replace(',','.'));if(isFinite(v)&&v>=0){P[i.dataset.p]=v;set('tp-params',P)}else i.value=fr(P[i.dataset.p],2)});
$('tpd-pdef').addEventListener('click',function(){P=C.defaults();try{localStorage.removeItem('tp-params')}catch(e){}drawParams()});
var fsel=$('tpd-freq');fsel.value=String(FREQ);fsel.addEventListener('change',function(){FREQ=+fsel.value;set('tp-freq',FREQ);if(mode==='ble'&&capteur)capteur.envoyer([2,FREQ&0xFF,FREQ>>8])});

/* ---------- Séance ---------- */
var recTimer=null;
function newData(){var d={t:[],angle_brut:[]};NOMS.forEach(function(n){d[n]=[]});return d}
$('tpd-rec').addEventListener('click',function(){if(rec)stopRec();else startRec()});
function startRec(){
  rec={t0:null,d:newData(),start:new Date(),src:mode==='sim'?'Simulation':'Capteur'};
  $('tpd-rec').textContent='■ Arrêter la séance';$('tpd-rec').classList.add('on');$('tpd-dl').hidden=true;
  $('tp-out').hidden=true;
  recTimer=setInterval(function(){
    var d=rec.d,n=d.t.length,dur=n?d.t[n-1]:0;
    var r=n>50?C.analyse(d,P):{tirs:[]},last=r.tirs[r.tirs.length-1];
    $('tpd-rinfo').innerHTML='<b>'+Math.floor(dur/60)+':'+('0'+Math.floor(dur%60)).slice(-2)+'</b> · '+r.tirs.length+' tir'+(r.tirs.length>1?'s':'')+(last?' · dernier : <span class="vb" style="--v:'+({ANTICIPE:'#12804a',LIMITE:'#c97a00',TARDIF:'#b3261e'}[last.code_verdict]||'#8a94a3')+'">'+esc(last.verdict)+'</span>':'');
  },1000);
}
var lastBlob=null;
function stopRec(){
  clearInterval(recTimer);var r=rec;rec=null;
  $('tpd-rec').textContent='● Démarrer une séance';$('tpd-rec').classList.remove('on');
  if(!r||r.d.t.length<20){$('tpd-rinfo').textContent='Séance trop courte : rien à analyser.';return}
  var res=C.analyse(r.d,P),bytes=C.buildXlsx(r.d,res,P,{source:r.src,date:r.start});
  var pad=function(n){return ('0'+n).slice(-2)},s=r.start;
  var name='TriggerPressure_seance_'+s.getFullYear()+'-'+pad(s.getMonth()+1)+'-'+pad(s.getDate())+'_'+pad(s.getHours())+pad(s.getMinutes())+(r.src==='Simulation'?'_simulation':'')+'.xlsx';
  lastBlob=new Blob([bytes],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  var a=$('tpd-dl');a.href=URL.createObjectURL(lastBlob);a.download=name;a.hidden=false;
  $('tpd-rinfo').textContent=res.tirs.length+' tir'+(res.tirs.length>1?'s':'')+' analysé'+(res.tirs.length>1?'s':'')+'. Le résultat est ci-dessous.';
  if(window.TPReader){window.TPReader.load(bytes.buffer,name);setTimeout(function(){$('tp-out').scrollIntoView({behavior:'smooth',block:'start'})},300)}
}

/* ---------- Courbes en direct ---------- */
var cv=$('tpd-cv'),ctx=cv.getContext('2d');
function frame(){
  requestAnimationFrame(frame);
  var now=performance.now();if(now-secT>=1000){freqMes=nbSec*1000/(now-secT);nbSec=0;secT=now;$('tpd-hz').textContent=mode?fr(freqMes)+' mesures/s':'—'}
  if(!mode||!live.length||$('tpd-live').hidden)return;
  var last=live[live.length-1];
  $('tpd-vals').innerHTML=NOMS.map(function(n,i){return '<div style="border-top:4px solid '+COUL[n]+'"><div class="k">'+C.CAPTEURS[i][1]+'</div><div class="fv">'+fr(last[n])+'<small> g</small></div></div>'}).join('')+'<div style="border-top:4px solid #1b2430"><div class="k">Angle du bras</div><div class="fv">'+fr(last.angle,1)+'<small>°</small></div></div>';
  var dpr=window.devicePixelRatio||1,W=cv.clientWidth,H=cv.clientHeight;
  if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  var L=48,R=8,h1=Math.round(H*0.6)-14,y2=h1+30,h2=H-y2-8,t1=last.t,t0=t1-LIVE_S;
  var X=function(t){return L+(t-t0)/LIVE_S*(W-L-R)};
  var hiP=Math.max(100,P.seuil_depart_coup_g*1.15);live.forEach(function(s){NOMS.forEach(function(n){if(s[n]>hiP)hiP=s[n]})});hiP*=1.05;
  var lo=Infinity,hi=-Infinity;live.forEach(function(s){if(s.angle<lo)lo=s.angle;if(s.angle>hi)hi=s.angle});if(hi-lo<10){var m=(hi+lo)/2;lo=m-5;hi=m+5}var pd=(hi-lo)*0.1;lo-=pd;hi+=pd;
  var YP=function(v){return 6+h1-v/hiP*h1},YA=function(v){return y2+h2-(v-lo)/(hi-lo)*h2};
  ctx.fillStyle='#fafbfc';ctx.fillRect(L,6,W-L-R,h1);ctx.fillRect(L,y2,W-L-R,h2);
  ctx.font='11px Inter,sans-serif';ctx.fillStyle='#5b6876';ctx.textAlign='right';ctx.strokeStyle='#e9edf1';ctx.lineWidth=1;
  var stp=hiP>1200?500:hiP>600?200:100;for(var v=0;v<=hiP;v+=stp){var y=YP(v);ctx.beginPath();ctx.moveTo(L,y);ctx.lineTo(W-R,y);ctx.stroke();ctx.fillText(fr(v)+' g',L-4,y+4)}
  [0,0.5,1].forEach(function(f){var v=lo+(hi-lo)*f,y=YA(v);ctx.beginPath();ctx.moveTo(L,y);ctx.lineTo(W-R,y);ctx.stroke();ctx.fillText(fr(v)+'°',L-4,y+4)});
  ctx.setLineDash([4,4]);ctx.strokeStyle='rgba(229,71,61,.5)';var ys=YP(P.seuil_depart_coup_g);ctx.beginPath();ctx.moveTo(L,ys);ctx.lineTo(W-R,ys);ctx.stroke();ctx.setLineDash([]);
  ctx.save();ctx.beginPath();ctx.rect(L,0,W-L-R,H);ctx.clip();
  function line(key,Y,col,w){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();for(var i=0;i<live.length;i++){var s=live[i],x=X(s.t),y=Y(s[key]);if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)}ctx.stroke()}
  ['paume','majeur','annulaire','auriculaire'].forEach(function(n){line(n,YP,COUL[n],1.3)});
  line('index',YP,COUL.index,2.2);line('angle',YA,'#1b2430',2);ctx.restore();
  ctx.textAlign='left';ctx.fillStyle='#5b6876';ctx.fillText('Pression (g)',L+6,20);ctx.fillText('Angle du bras',L+6,y2+14);
  if(rec){ctx.fillStyle='#b3261e';ctx.beginPath();ctx.arc(W-R-12,18,6,0,7);ctx.fill()}
}
requestAnimationFrame(frame);

if(!C.bluetoothOk())$('tpd-nobt').hidden=false;
drawCal();drawBras();drawParams();status();
})();
