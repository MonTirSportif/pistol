/* TriggerPressure : lecteur du fichier Excel de séance (lu sur l'appareil, rien n'est envoyé) */
(function(){
'use strict';
var root=document.getElementById('tp');if(!root)return;
var $=function(id){return document.getElementById(id)};
if(!$('tp-out'))root.insertAdjacentHTML('beforeend','<div id="tp-out" hidden style="margin-top:1rem"><div class="simu" id="tp-simu" hidden><b>Données simulées.</b> Ce fichier vient du simulateur du logiciel : ce ne sont pas les mesures d’un vrai tireur.</div><div class="chips" id="tp-chips"></div><div class="tiles" id="tp-tiles"></div><div class="card" style="margin-top:1rem"><h3>La séance</h3><div class="legend"><span><i style="background:#e5473d"></i>Index sur la détente</span><span><i style="background:#1b2430"></i>Angle du bras</span><span><i class="zone"></i>Montée du bras</span><span><i style="background:#e5473d;opacity:.5;height:0;border-top:2px dashed #e5473d"></i>Seuil de départ</span><label class="check"><input type="checkbox" id="tp-crosse" checked> Les 4 doigts de la crosse</label></div><div class="legend" style="margin-top:0"><span><i style="background:#7656d6"></i>Paume</span><span><i style="background:#2c6fb7"></i>Majeur</span><span><i style="background:#12938a"></i>Annulaire</span><span><i style="background:#8a5f00"></i>Auriculaire</span></div><svg id="tp-all" role="img" aria-label="Courbes de la séance : pression de l’index, prise de la crosse et angle du bras"></svg><div class="readout" id="tp-all-r"></div></div><div class="card"><h3>Les tirs</h3><div class="scroll"><table><thead><tr><th>Tir</th><th>Départ</th><th>Verdict</th><th>Pression à l’arrivée</th><th>Appui / montée</th><th>Pic</th><th>Prise</th></tr></thead><tbody id="tp-rows"></tbody></table></div><p class="note">« Appui / montée » : début de l’appui moins début de la montée du bras. Négatif, l’appui commence avant le bras ; positif, après. Touchez un tir pour le voir en détail.</p></div><div class="card" id="tp-shot"><div class="shot-head"><div class="shot-n" id="tp-shot-n"></div><div id="tp-shot-v"></div><div><button type="button" class="tp-btn ghost" id="tp-prev">← Précédent</button> <button type="button" class="tp-btn ghost" id="tp-next">Suivant →</button></div></div><p id="tp-shot-t" style="margin:0 0 .6rem"></p><svg id="tp-zoom" role="img" aria-label="Détail du tir : pression de l’index et angle du bras"></svg><div class="readout" id="tp-zoom-r"></div><div id="tp-grip"></div></div><div class="card"><h3>Comment lire</h3><p>Le verdict dépend de la <b>pression de l’index à l’arrivée du bras sur la cible</b>, en pourcentage du pic du tir (le rond sur le graphique du tir).</p><p id="tp-rule"></p><p class="note">Ces seuils sont des valeurs de départ que l’entraîneur peut ajuster dans le logiciel. Un autre réglage donnerait d’autres verdicts : gardez-les avec les résultats.</p><details style="margin-top:.6rem"><summary>Les réglages utilisés pour ce fichier</summary><div class="scroll" id="tp-params" style="margin-top:.6rem"></div></details></div></div>');
if(!$('tp-msg'))root.insertAdjacentHTML('afterbegin','<p class="note" id="tp-msg" aria-live="polite"></p>');
var NS='http://www.w3.org/2000/svg';

/* ---------- Lecture d'un .xlsx sans bibliothèque ---------- */
function u16(d,o){return d[o]|(d[o+1]<<8)}
function u32(d,o){return (d[o]|(d[o+1]<<8)|(d[o+2]<<16)|(d[o+3]<<24))>>>0}
function unzip(buf){
  var d=new Uint8Array(buf),e=-1;
  for(var i=d.length-22;i>=Math.max(0,d.length-66000);i--){if(u32(d,i)===0x06054b50){e=i;break}}
  if(e<0)throw new Error('zip');
  var n=u16(d,e+10),p=u32(d,e+16),files={},td=new TextDecoder('utf-8');
  for(var k=0;k<n;k++){
    if(u32(d,p)!==0x02014b50)throw new Error('zip');
    var meth=u16(d,p+10),csz=u32(d,p+20),nl=u16(d,p+28),xl=u16(d,p+30),cl=u16(d,p+32),lo=u32(d,p+42);
    var name=td.decode(d.subarray(p+46,p+46+nl));
    var ds=lo+30+u16(d,lo+26)+u16(d,lo+28);
    files[name]={m:meth,data:d.subarray(ds,ds+csz)};
    p+=46+nl+xl+cl;
  }
  return files;
}
function inflate(f){
  if(f.m===0)return Promise.resolve(new TextDecoder('utf-8').decode(f.data));
  if(f.m!==8)return Promise.reject(new Error('zip'));
  if(typeof DecompressionStream==='undefined')return Promise.reject(new Error('navigateur'));
  var s=new Blob([f.data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
  return new Response(s).text();
}
function xml(t){return new DOMParser().parseFromString(t,'application/xml')}
function colIdx(ref){var m=/^[A-Z]+/.exec(ref||'');if(!m)return -1;var n=0;for(var i=0;i<m[0].length;i++)n=n*26+m[0].charCodeAt(i)-64;return n-1}
function readXlsx(buf){
  var files=unzip(buf);
  function get(name){var f=files[name];return f?inflate(f):Promise.resolve(null)}
  return Promise.all([get('xl/workbook.xml'),get('xl/_rels/workbook.xml.rels'),get('xl/sharedStrings.xml')]).then(function(r){
    if(!r[0])throw new Error('format');
    var wb=xml(r[0]),rels=xml(r[1]||'<r/>'),ss=[];
    if(r[2]){var sx=xml(r[2]);[].forEach.call(sx.getElementsByTagName('si'),function(si){var t='';[].forEach.call(si.getElementsByTagName('t'),function(x){t+=x.textContent});ss.push(t)})}
    var map={};[].forEach.call(rels.getElementsByTagName('Relationship'),function(x){map[x.getAttribute('Id')]=x.getAttribute('Target')});
    var sheets=[].map.call(wb.getElementsByTagName('sheet'),function(s){
      var id=s.getAttribute('r:id')||s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id');
      var tg=(map[id]||'').replace(/^\/?xl\//,'').replace(/^\//,'');
      return {name:s.getAttribute('name'),path:'xl/'+tg};
    });
    return Promise.all(sheets.map(function(s){return get(s.path)})).then(function(txts){
      var out={};
      sheets.forEach(function(s,i){
        if(!txts[i]){out[s.name]=[];return}
        var doc=xml(txts[i]),rows=[];
        [].forEach.call(doc.getElementsByTagName('row'),function(row){
          var ri=(+row.getAttribute('r')||rows.length+1)-1,arr=[];
          [].forEach.call(row.getElementsByTagName('c'),function(c){
            var ci=colIdx(c.getAttribute('r'));if(ci<0)ci=arr.length;
            var t=c.getAttribute('t'),v=c.getElementsByTagName('v')[0],val=null;
            if(t==='s'&&v)val=ss[+v.textContent];
            else if(t==='inlineStr'){var is=c.getElementsByTagName('t');val='';[].forEach.call(is,function(x){val+=x.textContent})}
            else if(t==='b'&&v)val=v.textContent==='1';
            else if(t==='str'&&v)val=v.textContent;
            else if(v){var n=parseFloat(v.textContent);val=isNaN(n)?v.textContent:n}
            arr[ci]=val;
          });
          rows[ri]=arr;
        });
        out[s.name]=rows;
      });
      return out;
    });
  });
}

/* ---------- Outils ---------- */
function num(v){if(v==null||v==='')return null;if(typeof v==='number')return v;var n=parseFloat(String(v).replace(/\s/g,'').replace(',','.'));return isNaN(n)?null:n}
function fr(v,d){if(v==null||isNaN(v))return '—';return Number(v).toFixed(d==null?1:d).replace('.',',').replace('-','−')}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function findSheet(S,want){var k=Object.keys(S);for(var i=0;i<k.length;i++){if(k[i].toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')===want)return S[k[i]]}return null}
function table(rows){
  if(!rows||!rows.length)return [];
  var h=(rows[0]||[]).map(function(x){return String(x==null?'':x).trim()}),out=[];
  for(var i=1;i<rows.length;i++){var r=rows[i];if(!r||!r.some(function(x){return x!=null&&x!==''}))continue;var o={};h.forEach(function(k,j){if(k)o[k]=r[j]==null?null:r[j]});out.push(o)}
  return out;
}

var VERD={ANTICIPE:{c:'#12804a',l:'Appui anticipé'},LIMITE:{c:'#c97a00',l:'Limite'},TARDIF:{c:'#b3261e',l:"Appui à l'arrivée du bras"},BRAS_IMMOBILE:{c:'#8a94a3',l:'Bras immobile'},NON_ANALYSE:{c:'#8a94a3',l:'Non analysé'}};
var ETAT={'Constante':'#12804a','Instable':'#c97a00','Trop serré':'#b3261e','Pas de contact':'#8a94a3','Prise constante':'#12804a','Prise non constante':'#c97a00','Serrage excessif':'#b3261e'};
var DOIGTS=[['paume','Paume (pouce)','#7656d6'],['majeur','Majeur','#2c6fb7'],['annulaire','Annulaire','#12938a'],['auriculaire','Auriculaire','#8a5f00']];
function vcol(code){return (VERD[code]||VERD.NON_ANALYSE).c}

var S=null; /* séance chargée */

/* ---------- Chargement ---------- */
function load(buf,name){
  msg('Lecture du fichier…');
  readXlsx(buf).then(function(sh){
    var mes=findSheet(sh,'mesures'),tirs=findSheet(sh,'tirs');
    if(!mes||!tirs)throw new Error('format');
    var M=table(mes),cols={};
    if(!M.length)throw new Error('format');
    Object.keys(M[0]).forEach(function(k){cols[k]=M.map(function(r){return num(r[k])})});
    if(!cols.temps_s)throw new Error('format');
    var info={},lm=findSheet(sh,'lisez-moi')||[];
    lm.forEach(function(r){if(r&&r[0]&&r[2]!=null&&r[2]!=='')info[String(r[0]).trim()]=r[2]});
    var P={};table(findSheet(sh,'parametres')).forEach(function(r){if(r.parametre)P[r.parametre]={v:r.valeur,u:r.unite||'',x:r.explication||''}});
    var T=table(tirs).filter(function(r){return num(r.tir_n)!=null});
    S={name:name,t:cols.temps_s,c:cols,tirs:T,P:P,info:info,simu:/simul/i.test(String((P.source&&P.source.v)||info['Source des données']||''))};
    render();
  }).catch(function(e){
    S=null;$('tp-out').hidden=true;
    msg(e&&e.message==='navigateur'?'Ce navigateur ne sait pas ouvrir ce fichier : essayez avec une version récente de Chrome, Edge, Firefox ou Safari.':'Ce fichier ne ressemble pas à un export de séance TriggerPressure (il faut les feuilles « Mesures » et « Tirs »).',true);
  });
}
function msg(t,warn){var m=$('tp-msg');m.textContent=t||'';m.className='note'+(warn?' warn':'')}
function openFile(f){if(!f)return;var r=new FileReader();r.onload=function(){load(r.result,f.name)};r.readAsArrayBuffer(f)}
if($('tp-file'))$('tp-file').addEventListener('change',function(){openFile(this.files[0]);this.value=''});
var dz=$('tp-drop');if(dz){
['dragenter','dragover'].forEach(function(ev){dz.addEventListener(ev,function(e){e.preventDefault();dz.classList.add('over')})});
['dragleave','drop'].forEach(function(ev){dz.addEventListener(ev,function(e){e.preventDefault();dz.classList.remove('over')})});
dz.addEventListener('drop',function(e){var f=e.dataTransfer.files&&e.dataTransfer.files[0];openFile(f)});}
if($('tp-demo'))$('tp-demo').addEventListener('click',function(){
  msg('Chargement de l’exemple…');
  fetch(root.getAttribute('data-demo')).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){load(b,'Exemple (simulation)')}).catch(function(){msg('Impossible de charger l’exemple.',true)});
});

/* ---------- Affichage ---------- */
var sel=null;
function P(k,d){var p=S.P[k];var n=p?num(p.v):null;return n==null?d:n}
function render(){
  msg('');$('tp-out').hidden=false;
  var T=S.tirs,cnt={ANTICIPE:0,LIMITE:0,TARDIF:0,BRAS_IMMOBILE:0,NON_ANALYSE:0},pct=[];
  T.forEach(function(r){var c=r.code_verdict in cnt?r.code_verdict:'NON_ANALYSE';cnt[c]++;var p=num(r.pression_a_arrivee_pct);if(p!=null)pct.push(p)});
  var dur=S.t.length?S.t[S.t.length-1]:0;
  $('tp-simu').hidden=!S.simu;
  var chips=[['Fichier',S.name],['Export',S.info["Date de l'export"]],['Source',S.info['Source des données']||(S.P.source&&S.P.source.v)],['Durée',fr(num(S.info['Durée'])||dur,1)+' s'],['Mesures',S.t.length],['Fréquence',S.info['Fréquence de mesure']?S.info['Fréquence de mesure']+' Hz':null]];
  $('tp-chips').innerHTML=chips.filter(function(c){return c[1]!=null&&c[1]!==''}).map(function(c){return '<span class="chip">'+esc(c[0])+' : <b>'+esc(c[1])+'</b></span>'}).join('');
  var avg=pct.length?pct.reduce(function(a,b){return a+b},0)/pct.length:null;
  $('tp-tiles').innerHTML=
    tile('Tirs',T.length,'')+
    tile('Appui anticipé',cnt.ANTICIPE,'',VERD.ANTICIPE.c)+
    tile('Limite',cnt.LIMITE,'',VERD.LIMITE.c)+
    tile("Appui à l'arrivée",cnt.TARDIF,'',VERD.TARDIF.c)+
    tile('Bras immobile',cnt.BRAS_IMMOBILE+cnt.NON_ANALYSE,'',VERD.BRAS_IMMOBILE.c)+
    tile("Pression à l'arrivée du bras",avg==null?'—':fr(avg,0),avg==null?'':' % du pic, en moyenne');
  /* tableau des tirs */
  $('tp-rows').innerHTML=T.map(function(r,i){var c=r.code_verdict;
    return '<tr tabindex="0" data-i="'+i+'"><td><b>'+fr(num(r.tir_n),0)+'</b></td><td>'+fr(num(r.t_depart_s),1)+' s</td><td><span class="vb" style="--v:'+vcol(c)+'">'+esc(r.verdict||(VERD[c]||VERD.NON_ANALYSE).l)+'</span></td><td>'+(num(r.pression_a_arrivee_pct)==null?'—':fr(num(r.pression_a_arrivee_pct),num(r.pression_a_arrivee_pct)<10?1:0)+' %')+'</td><td>'+(num(r.decalage_appui_vs_bras_s)==null?'—':fr(num(r.decalage_appui_vs_bras_s),2)+' s')+'</td><td>'+fr(num(r.pic_pression_g),0)+' g</td><td><span class="eb" style="--e:'+(ETAT[r.prise_globale]||'#8a94a3')+'">'+esc(r.prise_globale||'—')+'</span></td></tr>'}).join('');
  /* paramètres */
  var keys=Object.keys(S.P);
  $('tp-params').innerHTML=keys.length?'<table><thead><tr><th>Réglage</th><th>Valeur</th><th>Signification</th></tr></thead><tbody>'+keys.map(function(k){var p=S.P[k];var v=num(p.v);return '<tr><td><code>'+esc(k)+'</code></td><td>'+(v==null?esc(p.v):fr(v,v%1?2:0))+' '+esc(p.u)+'</td><td>'+esc(p.x)+'</td></tr>'}).join('')+'</tbody></table>':'<p class="note">Pas de feuille « Parametres » dans ce fichier.</p>';
  $('tp-rule').innerHTML='Avec les réglages de ce fichier : <b style="color:'+VERD.ANTICIPE.c+'">appui anticipé</b> à partir de '+fr(P('appui_anticipe_a_partir_de_pct',30),0)+' % du pic à l’arrivée du bras, <b style="color:'+VERD.LIMITE.c+'">limite</b> entre '+fr(P('appui_tardif_sous_pct',10),0)+' et '+fr(P('appui_anticipe_a_partir_de_pct',30),0)+' %, <b style="color:'+VERD.TARDIF.c+'">appui à l’arrivée</b> sous '+fr(P('appui_tardif_sous_pct',10),0)+' %. Le bras est « immobile » sous '+fr(P('vitesse_bras_min_deg_s',3),0)+' °/s. Un doigt est « instable » au-delà de '+fr(P('prise_variation_max_pct',15),0)+' % de variation, « trop serré » au-dessus de '+fr(P('prise_limite_serrage_g',200),0)+' g.';
  sel=null;
  drawAll();
  var first=T.findIndex(function(r){return r.code_verdict!=='BRAS_IMMOBILE'});
  select(first<0?0:first,false);
}
function tile(k,v,small,col){return '<div class="tile"'+(col?' style="border-left:4px solid '+col+'"':'')+'><div class="k">'+esc(k)+'</div><div class="v">'+v+(small?'<small>'+esc(small)+'</small>':'')+'</div></div>'}

$('tp-rows').addEventListener('click',function(e){var tr=e.target.closest('tr[data-i]');if(tr)select(+tr.dataset.i,true)});
$('tp-rows').addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){var tr=e.target.closest('tr[data-i]');if(tr){e.preventDefault();select(+tr.dataset.i,true)}}});
$('tp-prev').addEventListener('click',function(){if(sel>0)select(sel-1,false)});
$('tp-next').addEventListener('click',function(){if(sel<S.tirs.length-1)select(sel+1,false)});
$('tp-crosse').addEventListener('change',function(){drawAll();if(sel!=null)drawShot()});

function select(i,scroll){
  if(!S||!S.tirs[i])return;sel=i;
  [].forEach.call($('tp-rows').querySelectorAll('tr'),function(tr){tr.classList.toggle('on',+tr.dataset.i===i)});
  $('tp-prev').disabled=i===0;$('tp-next').disabled=i===S.tirs.length-1;
  var r=S.tirs[i],c=r.code_verdict,v=VERD[c]||VERD.NON_ANALYSE;
  $('tp-shot-n').innerHTML='Tir '+fr(num(r.tir_n),0)+'<small>départ à '+fr(num(r.t_depart_s),2)+' s · pic '+fr(num(r.pic_pression_g),0)+' g</small>';
  $('tp-shot-v').innerHTML='<span class="vb big" style="--v:'+v.c+'">'+esc(r.verdict||v.l)+'</span>';
  var pct=num(r.pression_a_arrivee_pct),dec=num(r.decalage_appui_vs_bras_s),txt='';
  if(c==='BRAS_IMMOBILE')txt='Le bras n’a pas monté avant ce tir (vitesse restée sous '+fr(P('vitesse_bras_min_deg_s',3),0)+' °/s) : on ne peut pas juger le moment de l’appui. Le tir n’est pas analysé.';
  else if(c==='NON_ANALYSE')txt='Ce tir était encore en cours d’analyse au moment de l’export.';
  else{
    txt='Quand le bras est arrivé sur la cible, l’index appuyait déjà à <b>'+fr(pct,pct!=null&&pct<10?1:0)+' %</b> de la pression finale ('+fr(num(r.pression_a_arrivee_g),0)+' g). ';
    if(c==='ANTICIPE')txt+='L’appui a commencé pendant la montée du bras : c’est la bonne technique.';
    else if(c==='LIMITE')txt+='L’appui a démarré tard dans la montée : il faut commencer à appuyer plus tôt.';
    else txt+='Le bras est monté, puis l’appui a commencé une fois arrivé : c’est à corriger.';
    if(dec!=null)txt+=' L’appui a commencé <b>'+fr(Math.abs(dec),2)+' s '+(dec<0?'avant':'après')+'</b> le début de la montée du bras, qui a duré '+fr(num(r.duree_montee_s),2)+' s.';
  }
  $('tp-shot-t').innerHTML=txt;
  $('tp-grip').innerHTML='<p class="gh">La prise de la crosse sur les '+fr(P('prise_fenetre_s',1.5),1)+' s avant le coup : <span class="eb" style="--e:'+(ETAT[r.prise_globale]||'#8a94a3')+'">'+esc(r.prise_globale||'—')+'</span></p><div class="fing">'+DOIGTS.map(function(d){var e=r[d[0]+'_etat'];return '<div style="border-top:4px solid '+d[2]+'"><div class="k">'+d[1]+'</div><div class="fv">'+fr(num(r[d[0]+'_moyenne_g']),0)+' <small>g en moyenne</small></div><div class="k">variation '+fr(num(r[d[0]+'_variation_pct']),1)+' %</div><span class="eb" style="--e:'+(ETAT[e]||'#8a94a3')+'">'+esc(e||'—')+'</span></div>'}).join('')+'</div>';
  drawShot();drawAll();
  if(scroll)$('tp-shot').scrollIntoView({behavior:'smooth',block:'start'});
}

/* ---------- Graphiques SVG ---------- */
function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function range(arr,i0,i1){var lo=Infinity,hi=-Infinity;for(var i=i0;i<=i1;i++){var v=arr[i];if(v==null)continue;if(v<lo)lo=v;if(v>hi)hi=v}return [lo,hi]}
function idx(t){var a=S.t,lo=0,hi=a.length-1;while(lo<hi){var m=(lo+hi)>>1;if(a[m]<t)lo=m+1;else hi=m}return lo}
function ticks(lo,hi,n){var span=hi-lo||1,step=Math.pow(10,Math.floor(Math.log10(span/n))),err=span/n/step;if(err>=7.5)step*=10;else if(err>=3.5)step*=5;else if(err>=1.5)step*=2;var out=[];for(var v=Math.ceil(lo/step)*step;v<=hi+1e-9;v+=step)out.push(+v.toFixed(6));return out}

function chart(svg,t0,t1,o){
  while(svg.firstChild)svg.removeChild(svg.firstChild);
  var W=Math.max(300,svg.clientWidth||svg.parentNode.clientWidth||700),H=o.h,L=46,R=10,gap=22,top=8,bot=24;
  svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.setAttribute('height',H);
  var h1=Math.round((H-top-bot-gap)*0.58),h2=H-top-bot-gap-h1,y1=top,y2=top+h1+gap;
  var i0=Math.max(0,idx(t0)-1),i1=Math.min(S.t.length-1,idx(t1)+1);
  var X=function(t){return L+(t-t0)/(t1-t0)*(W-L-R)};
  var crosse=$('tp-crosse').checked;
  var pr=range(S.c.pression_index_g||[],i0,i1),hiP=pr[1];
  if(crosse)DOIGTS.forEach(function(d){var a=S.c[d[0]+'_g'];if(a){var rr=range(a,i0,i1);if(rr[1]>hiP)hiP=rr[1]}});
  if(!isFinite(hiP)||hiP<50)hiP=50;var loP=Math.min(0,isFinite(pr[0])?pr[0]:0);hiP*=1.08;
  var ang=S.c.angle_bras_deg||[],ar=range(ang,i0,i1);if(!isFinite(ar[0])){ar=[-10,10]}var pad=Math.max(2,(ar[1]-ar[0])*0.12);var loA=ar[0]-pad,hiA=ar[1]+pad;
  var YP=function(v){return y1+h1-(v-loP)/(hiP-loP)*h1},YA=function(v){return y2+h2-(v-loA)/(hiA-loA)*h2};
  /* fonds */
  el('rect',{x:L,y:y1,width:W-L-R,height:h1,fill:'#fafbfc',stroke:'#e3e7ec'},svg);
  el('rect',{x:L,y:y2,width:W-L-R,height:h2,fill:'#fafbfc',stroke:'#e3e7ec'},svg);
  var clip=el('clipPath',{id:svg.id+'-c'},el('defs',{},svg));el('rect',{x:L,y:0,width:W-L-R,height:H},clip);
  var g=el('g',{'clip-path':'url(#'+svg.id+'-c)'},svg);
  /* zones de montée du bras */
  var mt=S.c.montee_bras_tir_n;
  if(mt){var st=null;for(var i=i0;i<=i1+1;i++){var on=i<=i1&&mt[i]!=null;if(on&&st===null)st=i;if(!on&&st!==null){var xa=X(S.t[st]),xb=X(S.t[i-1]);el('rect',{x:xa,y:y1,width:Math.max(1,xb-xa),height:H-top-bot,fill:'rgba(44,111,183,.11)'},g);st=null}}}
  /* grilles */
  ticks(loP,hiP,4).forEach(function(v){var y=YP(v);el('line',{x1:L,x2:W-R,y1:y,y2:y,stroke:'#e9edf1'},svg);var t=el('text',{x:L-6,y:y+4,'text-anchor':'end','font-size':11,fill:'#5b6876'},svg);t.textContent=fr(v,0)});
  ticks(loA,hiA,3).forEach(function(v){var y=YA(v);el('line',{x1:L,x2:W-R,y1:y,y2:y,stroke:'#e9edf1'},svg);var t=el('text',{x:L-6,y:y+4,'text-anchor':'end','font-size':11,fill:'#5b6876'},svg);t.textContent=fr(v,0)+'°'});
  ticks(t0,t1,Math.max(3,Math.min(o.xt||8,Math.floor((W-L-R)/80)))).forEach(function(v){var x=X(v);if(x<L-1||x>W-R+1)return;el('line',{x1:x,x2:x,y1:H-bot,y2:H-bot+4,stroke:'#9aa5b1'},svg);var t=el('text',{x:x,y:H-6,'text-anchor':'middle','font-size':11,fill:'#5b6876'},svg);t.textContent=fr(v,(t1-t0)<6?1:0)+' s'});
  var l1=el('text',{x:L+6,y:y1+14,'font-size':11,fill:'#5b6876'},svg);l1.textContent='Pression (g)';
  var l2=el('text',{x:L+6,y:y2+14,'font-size':11,fill:'#5b6876'},svg);l2.textContent='Angle du bras';
  /* courbes */
  var step=Math.max(1,Math.floor((i1-i0)/(W*1.5)));
  function line(arr,Y,col,w,op){if(!arr)return;var d='',pen=false;for(var i=i0;i<=i1;i+=step){var v=arr[i];if(v==null){pen=false;continue}d+=(pen?'L':'M')+X(S.t[i]).toFixed(1)+' '+Y(v).toFixed(1);pen=true}el('path',{d:d,fill:'none',stroke:col,'stroke-width':w,'stroke-linejoin':'round','stroke-opacity':op||1},g)}
  if(crosse)DOIGTS.forEach(function(d){line(S.c[d[0]+'_g'],YP,d[2],1.3,.85)});
  line(S.c.pression_index_g,YP,'#e5473d',2.2);
  line(ang,YA,'#1b2430',2);
  /* seuil de départ */
  var sd=P('seuil_depart_coup_g',null);if(sd!=null&&sd<hiP){var ys=YP(sd);el('line',{x1:L,x2:W-R,y1:ys,y2:ys,stroke:'#e5473d','stroke-dasharray':'4 4','stroke-opacity':.5},svg)}
  if(o.draw)o.draw(g,X,y1,H-bot,YP,YA);
  /* curseur */
  var cur=el('line',{x1:0,x2:0,y1:y1,y2:H-bot,stroke:'#1b2430','stroke-opacity':.35,visibility:'hidden'},svg);
  var hit=el('rect',{x:L,y:0,width:W-L-R,height:H,fill:'transparent'},svg);
  function at(e){var b=svg.getBoundingClientRect();var x=(e.clientX-b.left)*W/b.width;return t0+(x-L)/(W-L-R)*(t1-t0)}
  hit.addEventListener('mousemove',function(e){var t=at(e),i=idx(t),x=X(S.t[i]);cur.setAttribute('x1',x);cur.setAttribute('x2',x);cur.setAttribute('visibility','visible');readout(o.out,i)});
  hit.addEventListener('mouseleave',function(){cur.setAttribute('visibility','hidden');$(o.out).innerHTML=o.hint||''});
  if(o.click)hit.addEventListener('click',function(e){o.click(at(e))});
  $(o.out).innerHTML=o.hint||'';
}
function readout(id,i){var c=S.c,s='<b>'+fr(S.t[i],2)+' s</b> · index <b style="color:#e5473d">'+fr(c.pression_index_g&&c.pression_index_g[i],0)+' g</b> · bras '+fr(c.angle_bras_deg&&c.angle_bras_deg[i],1)+'° ('+fr(c.vitesse_bras_deg_s&&c.vitesse_bras_deg_s[i],1)+' °/s)';
  if($('tp-crosse').checked)s+=' · '+DOIGTS.map(function(d){return '<span style="color:'+d[2]+'">'+d[1].split(' ')[0].toLowerCase()+' '+fr(c[d[0]+'_g']&&c[d[0]+'_g'][i],0)+'</span>'}).join(' · ');
  $(id).innerHTML=s}

function drawAll(){
  if(!S)return;var tmax=S.t[S.t.length-1];
  chart($('tp-all'),S.t[0],tmax,{h:300,out:'tp-all-r',hint:'Touchez un tir sur le graphique pour le voir en détail.',
    draw:function(g,X,ya,yb){S.tirs.forEach(function(r,i){var t=num(r.t_depart_s);if(t==null)return;var x=X(t),c=vcol(r.code_verdict);el('line',{x1:x,x2:x,y1:ya,y2:yb,stroke:c,'stroke-width':i===sel?3:1.6},g);var lb=el('g',{},g);el('circle',{cx:x,cy:ya+11,r:i===sel?10:9,fill:c,stroke:'#fff','stroke-width':2},lb);var t2=el('text',{x:x,y:ya+15,'text-anchor':'middle','font-size':11,'font-weight':700,fill:'#fff'},lb);t2.textContent=fr(num(r.tir_n),0)})},
    click:function(t){var best=-1,bd=Infinity;S.tirs.forEach(function(r,i){var d=Math.abs(num(r.t_depart_s)-t);if(d<bd){bd=d;best=i}});if(best>=0)select(best,true)}});
}
function drawShot(){
  if(!S||sel==null)return;var r=S.tirs[sel],td=num(r.t_depart_s),deb=num(r.debut_montee_bras_s),deba=num(r.debut_appui_s);
  var w=P('fenetre_analyse_avant_tir_s',3);var t0=td-w;if(deb!=null)t0=Math.min(t0,deb-0.5);if(deba!=null)t0=Math.min(t0,deba-0.5);
  var t1=td+0.8;t0=Math.max(S.t[0],t0);t1=Math.min(S.t[S.t.length-1],t1);
  var marks=[[deb,'Début montée','#2c6fb7'],[num(r.arrivee_bras_s),'Arrivée du bras','#2c6fb7'],[deba,'Début appui','#e5473d'],[td,'Départ','#1b2430']].filter(function(m){return m[0]!=null});
  chart($('tp-zoom'),t0,t1,{h:330,xt:6,out:'tp-zoom-r',hint:'Survolez le graphique pour lire les valeurs.',
    draw:function(g,X,ya,yb,YP){
      var boxes=[[],[],[],[]],xr=X(t1);
      marks.forEach(function(m){var x=X(m[0]);el('line',{x1:x,x2:x,y1:ya,y2:yb,stroke:m[2],'stroke-width':1.4,'stroke-dasharray':m[1]==='Départ'?'':'5 4'},g);
        var lw=m[1].length*6.4,right=x+4+lw<=xr,a=right?x+4:x-4-lw,b2=a+lw,lane=0;
        while(lane<3&&boxes[lane].some(function(bx){return a<bx[1]+6&&b2>bx[0]-6}))lane++;boxes[lane].push([a,b2]);
        var tx=el('text',{x:right?x+4:x-4,y:ya+28+lane*15,'text-anchor':right?'start':'end','font-size':11,'font-weight':600,fill:m[2]},g);tx.textContent=m[1]});
      var arr=num(r.arrivee_bras_s),pa=num(r.pression_a_arrivee_g);
      if(arr!=null&&pa!=null){el('circle',{cx:X(arr),cy:YP(pa),r:5,fill:'#fff',stroke:vcol(r.code_verdict),'stroke-width':3},g)}
    }});
}
window.TPReader={load:load};
var rz;window.addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){if(S){drawAll();drawShot()}},150)});
})();
