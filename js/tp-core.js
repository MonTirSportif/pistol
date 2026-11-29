/* TriggerPressure — cœur commun : conversion des capteurs, angle du bras,
   analyse des tirs, export Excel au format TriggerPressure, simulateur, capteur Bluetooth. */
(function(){
'use strict';

/* ---------- Réglages d'analyse (valeurs de départ) ---------- */
var PARAMS=[
 ['seuil_depart_coup_g',500,'g',"La pression de l'index qui franchit ce seuil déclenche la détection d'un tir."],
 ['vitesse_bras_min_deg_s',3,'°/s',"Au-dessus, le bras monte ; en dessous, il est à l'arrêt."],
 ['appui_anticipe_a_partir_de_pct',20,'%',"Pression à l'arrivée du bras (en % du pic) à partir de laquelle l'appui est « anticipé »."],
 ['appui_tardif_sous_pct',10,'%',"En dessous, l'appui est « à l'arrivée du bras » (tardif)."],
 ['debut_appui_g',50,'g',"Pression à partir de laquelle l'appui est considéré comme commencé."],
 ['duree_min_montee_s',0.15,'s',"Durée minimale d'une montée de bras."],
 ['fenetre_analyse_avant_tir_s',3,'s',"Durée analysée avant le départ du coup pour retrouver la montée du bras."],
 ['fenetre_vitesse_s',0.2,'s',"Fenêtre de calcul de la vitesse du bras (pente de l'angle)."],
 ['prise_contact_g',20,'g',"Pression moyenne en dessous de laquelle un doigt est « sans contact »."],
 ['prise_limite_serrage_g',200,'g',"Pic au-dessus duquel un doigt est « trop serré »."],
 ['prise_variation_max_pct',15,'%',"Variation au-delà de laquelle un doigt est « instable »."],
 ['prise_fenetre_s',1.5,'s',"Durée évaluée pour la prise de la crosse."]
];
function defaults(){var o={};PARAMS.forEach(function(p){o[p[0]]=p[1]});return o}
var CAPTEURS=[['index','Index (détente)'],['paume','Paume (pouce)'],['majeur','Majeur'],['annulaire','Annulaire'],['auriculaire','Auriculaire']];
var DOIGTS=['paume','majeur','annulaire','auriculaire'];

/* ---------- Capteurs FSR ---------- */
/* Pont diviseur : FSR vers 3V3, 10 kΩ vers GND, mesure proportionnelle à l'alimentation.
   Conductance du FSR en microsiemens : G = 100·x/(1−x) avec x = brut/4095. */
function conductance(raw){var x=raw/4095;if(x<=0)return 0;if(x>0.999)x=0.999;return 100*x/(1-x)}
/* grammes = k · (G − G0)^n. Valeurs par défaut approchées (capteur non étalonné). */
var CAL_DEFAUT={g0:0,k:0.14,n:1.43,pts:[]};
function grams(G,c){var d=G-(c.g0||0);if(d<=0)return 0;return c.k*Math.pow(d,c.n)}
/* Ajuste k et n sur les points [ΔG, grammes] (moindres carrés en log-log). */
function fit(c){
  var p=(c.pts||[]).filter(function(q){return q[0]>0&&q[1]>0});
  if(!p.length){c.k=CAL_DEFAUT.k;c.n=CAL_DEFAUT.n;return c}
  if(p.length===1){c.n=CAL_DEFAUT.n;c.k=p[0][1]/Math.pow(p[0][0],c.n);return c}
  var sx=0,sy=0,sxx=0,sxy=0,n=p.length;
  p.forEach(function(q){var x=Math.log(q[0]),y=Math.log(q[1]);sx+=x;sy+=y;sxx+=x*x;sxy+=x*y});
  var den=n*sxx-sx*sx;
  if(Math.abs(den)<1e-9){c.n=CAL_DEFAUT.n;c.k=p[0][1]/Math.pow(p[0][0],c.n);return c}
  c.n=(n*sxy-sx*sy)/den;c.k=Math.exp((sy-c.n*sx)/n);
  if(!(c.n>0.3&&c.n<4)){c.n=CAL_DEFAUT.n;c.k=p[p.length-1][1]/Math.pow(p[p.length-1][0],c.n)}
  return c;
}

/* ---------- Angle du bras (fusion accéléromètre + gyroscope) ---------- */
function norm(v){var l=Math.hypot(v[0],v[1],v[2])||1;return [v[0]/l,v[1]/l,v[2]/l]}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
var BRAS_DEFAUT={B:[1,0,0],U:[0,0,1]};  /* B = axe du canon dans le repère de la carte, U = « haut » quand le bras est horizontal */
/* Calcule l'axe du canon à partir de deux positions : bras horizontal (a1) et bras baissé (a2). */
function brasDepuisPoses(a1,a2){
  var U=norm(a1),U2=norm(a2),d=dot(U2,U);
  var v=[-(U2[0]-d*U[0]),-(U2[1]-d*U[1]),-(U2[2]-d*U[2])];
  if(Math.hypot(v[0],v[1],v[2])<0.15)return null;   /* pas assez de différence entre les deux positions */
  return {B:norm(v),U:U};
}
function Fusion(bras){this.b=bras||BRAS_DEFAUT;this.a=null;this.t=null}
Fusion.prototype.step=function(t,acc,gyr){
  var B=this.b.B,n=Math.hypot(acc[0],acc[1],acc[2]);
  var s=n>0?dot(acc,B)/n:0;if(s>1)s=1;if(s<-1)s=-1;
  var aAcc=Math.asin(s)*180/Math.PI;
  if(this.a===null||this.t===null){this.a=aAcc;this.t=t;return this.a}
  var dt=t-this.t;this.t=t;
  if(!(dt>0&&dt<0.2)){this.a=aAcc;return this.a}
  var L=norm(cross(B,n>0?[acc[0]/n,acc[1]/n,acc[2]/n]:this.b.U));
  var rate=dot(gyr,L);
  var k=0.98;this.a=k*(this.a+rate*dt)+(1-k)*aAcc;
  return this.a;
};

/* ---------- Analyse d'une séance ---------- */
/* s = {t:[s], index:[g], paume:[g], majeur, annulaire, auriculaire, angle_brut:[°]} */
function analyse(s,P){
  P=P||defaults();
  var N=s.t.length,t=s.t,p=s.index,a=s.angle_brut;
  var lisse=new Array(N),vit=new Array(N),tir=new Array(N),montee=new Array(N);
  var e=null;
  for(var i=0;i<N;i++){
    if(a[i]==null){lisse[i]=null;continue}
    if(e===null)e=a[i];else{var dt=t[i]-t[i-1],al=dt>0?Math.min(1,dt/0.08):1;e+=al*(a[i]-e)}
    lisse[i]=e;
  }
  var j=0,fw=P.fenetre_vitesse_s;
  for(i=0;i<N;i++){
    while(j<i&&t[i]-t[j+1]>=fw)j++;
    vit[i]=(t[i]-t[j]>=fw*0.6&&a[i]!=null&&a[j]!=null)?(a[i]-a[j])/(t[i]-t[j]):null;
  }
  function idx(tt){var lo=0,hi=N-1;while(lo<hi){var m=(lo+hi)>>1;if(t[m]<tt)lo=m+1;else hi=m}return lo}
  /* détection des tirs : la pression franchit le seuil en montant */
  var departs=[],arme=true,seuil=P.seuil_depart_coup_g;
  for(i=1;i<N;i++){
    if(arme&&p[i]>=seuil&&p[i-1]<seuil){departs.push(i);tir[i]=1;arme=false}
    else if(!arme&&p[i]<seuil*0.5)arme=true;
  }
  var tirs=[];
  departs.forEach(function(id,k){
    var td=t[id],r={tir_n:k+1,t_depart_s:td};
    /* pic */
    var fin=Math.min(N-1,idx(td+1.0)),nextDep=k+1<departs.length?departs[k+1]-1:N-1,pic=0;fin=Math.min(fin,nextDep);
    for(var q=id;q<=fin;q++){if(p[q]>pic)pic=p[q];if(q>id&&p[q]<seuil*0.5)break}
    r.pic_pression_g=pic;
    /* début de l'appui */
    var q2=id;while(q2>0&&p[q2-1]>=P.debut_appui_g)q2--;r.debut_appui_s=t[q2];
    /* montée du bras : dernière période où la vitesse dépasse le seuil, dans la fenêtre avant le tir */
    var i0=idx(td-P.fenetre_analyse_avant_tir_s),best=null,st=null;
    for(var m=i0;m<=id;m++){
      var on=vit[m]!=null&&vit[m]>P.vitesse_bras_min_deg_s;
      if(on&&st===null)st=m;
      if((!on||m===id)&&st!==null){var en=on?m:m;if(t[en]-t[st]>=P.duree_min_montee_s)best=[st,en,on&&m===id];st=null}
    }
    if(!best){r.code_verdict='BRAS_IMMOBILE';r.verdict='Bras immobile'}
    else{
      r.debut_montee_bras_s=t[best[0]];r.arrivee_bras_s=best[2]?td:t[best[1]];
      var ia=best[2]?id:best[1];
      r.duree_montee_s=r.arrivee_bras_s-r.debut_montee_bras_s;
      r.decalage_appui_vs_bras_s=r.debut_appui_s-r.debut_montee_bras_s;
      r.pression_a_arrivee_g=p[ia];
      r.pression_a_arrivee_pct=pic>0?p[ia]/pic*100:0;
      for(var z=best[0];z<=ia;z++)montee[z]=k+1;
      var pc=r.pression_a_arrivee_pct;
      if(pc>=P.appui_anticipe_a_partir_de_pct){r.code_verdict='ANTICIPE';r.verdict='Appui anticipé'}
      else if(pc<P.appui_tardif_sous_pct){r.code_verdict='TARDIF';r.verdict="Appui à l'arrivée du bras"}
      else{r.code_verdict='LIMITE';r.verdict='Limite'}
    }
    /* prise de la crosse */
    var g0=idx(td-P.prise_fenetre_s),pire=0;
    DOIGTS.forEach(function(d){
      var arr=s[d],sum=0,n=0,hi=-Infinity,lo=Infinity;
      for(var w=g0;w<id;w++){var v=arr[w];if(v==null)continue;sum+=v;n++;if(v>hi)hi=v;if(v<lo)lo=v}
      var moy=n?sum/n:0,va=moy>0?(hi-lo)/moy*100:0,et;
      if(moy<P.prise_contact_g)et='Pas de contact';
      else if(hi>P.prise_limite_serrage_g){et='Trop serré';pire=Math.max(pire,2)}
      else if(va>P.prise_variation_max_pct){et='Instable';pire=Math.max(pire,1)}
      else et='Constante';
      r[d+'_moyenne_g']=moy;r[d+'_variation_pct']=n?va:null;r[d+'_etat']=et;
    });
    r.prise_globale=['Prise constante','Prise non constante','Serrage excessif'][pire];
    tirs.push(r);
  });
  return {angle:lisse,vitesse:vit,tir:tir,montee:montee,tirs:tirs};
}

/* ---------- Écriture d'un .xlsx (sans bibliothèque) ---------- */
var CRC=(function(){var c,t=new Uint32Array(256);for(var n=0;n<256;n++){c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(b){var c=0xFFFFFFFF;for(var i=0;i<b.length;i++)c=CRC[(c^b[i])&0xFF]^(c>>>8);return (c^0xFFFFFFFF)>>>0}
function zip(files){
  var enc=new TextEncoder(),parts=[],cd=[],off=0;
  files.forEach(function(f){
    var name=enc.encode(f[0]),data=enc.encode(f[1]),crc=crc32(data),h=new DataView(new ArrayBuffer(30));
    h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);
    h.setUint16(10,0,true);h.setUint16(12,0x21,true);h.setUint32(14,crc,true);h.setUint32(18,data.length,true);h.setUint32(22,data.length,true);h.setUint16(26,name.length,true);h.setUint16(28,0,true);
    parts.push(new Uint8Array(h.buffer),name,data);
    var c=new DataView(new ArrayBuffer(46));
    c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(10,0,true);
    c.setUint16(12,0,true);c.setUint16(14,0x21,true);c.setUint32(16,crc,true);c.setUint32(20,data.length,true);c.setUint32(24,data.length,true);
    c.setUint16(28,name.length,true);c.setUint32(42,off,true);
    cd.push(new Uint8Array(c.buffer),name);
    off+=30+name.length+data.length;
  });
  var cdl=cd.reduce(function(s,x){return s+x.length},0),e=new DataView(new ArrayBuffer(22));
  e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cdl,true);e.setUint32(16,off,true);
  var all=parts.concat(cd,[new Uint8Array(e.buffer)]),len=all.reduce(function(s,x){return s+x.length},0),out=new Uint8Array(len),o=0;
  all.forEach(function(x){out.set(x,o);o+=x.length});
  return out;
}
function xe(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]}).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'')}
function colName(i){var s='';i++;while(i>0){var m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26)}return s}
function sheetXml(rows,bold){
  var x=['<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>'];
  rows.forEach(function(r,ri){
    x.push('<row r="'+(ri+1)+'">');
    (r||[]).forEach(function(v,ci){
      if(v==null||v===''||(typeof v==='number'&&!isFinite(v)))return;
      var ref=colName(ci)+(ri+1),st=bold&&bold(ri)?' s="1"':'';
      if(typeof v==='number')x.push('<c r="'+ref+'"'+st+'><v>'+v+'</v></c>');
      else x.push('<c r="'+ref+'"'+st+' t="inlineStr"><is><t xml:space="preserve">'+xe(v)+'</t></is></c>');
    });
    x.push('</row>');
  });
  x.push('</sheetData></worksheet>');return x.join('');
}
function rd(v,d){if(v==null||!isFinite(v))return null;var m=Math.pow(10,d);return Math.round(v*m)/m}
function frn(v,d){return v==null?'':String(rd(v,d)).replace('.',',')}
/* Construit le fichier Excel de séance. meta = {source:'Simulation'|'Capteur', date:Date} */
function buildXlsx(s,res,P,meta){
  P=P||defaults();meta=meta||{};
  var N=s.t.length,simu=/simul/i.test(meta.source||''),dur=N?s.t[N-1]:0,freq=N>1?(N-1)/(s.t[N-1]-s.t[0]):0;
  var cnt={ANTICIPE:0,LIMITE:0,TARDIF:0,BRAS_IMMOBILE:0},pct=[];
  res.tirs.forEach(function(r){cnt[r.code_verdict]=(cnt[r.code_verdict]||0)+1;if(r.pression_a_arrivee_pct!=null)pct.push(r.pression_a_arrivee_pct)});
  var d=meta.date||new Date(),pad=function(n){return ('0'+n).slice(-2)};
  var ds=pad(d.getDate())+'/'+pad(d.getMonth()+1)+'/'+d.getFullYear()+' '+pad(d.getHours())+':'+pad(d.getMinutes());
  var lis=[['TriggerPressure : export de séance','',''],
    simu?['ATTENTION','',"Ces données sont SIMULÉES (simulateur de la page MonTirSportif) : ce ne sont pas des mesures d'un vrai tireur. Elles servent à tester l'analyse et le format du fichier."]:['',"",''],
    [],['LA SÉANCE','',''],
    ["Date de l'export",'',ds],['Source des données','',simu?'Simulation':'Capteur TriggerPressure (Bluetooth)'],
    ['Durée','s',frn(dur,1)],['Nombre de mesures','',String(N)],['Fréquence de mesure','Hz',String(Math.round(freq))],
    ['Nombre de tirs','',String(res.tirs.length)],
    ['Verdicts des tirs','',cnt.ANTICIPE+' appui anticipé · '+cnt.LIMITE+" limite · "+cnt.TARDIF+" appui à l'arrivée du bras · "+cnt.BRAS_IMMOBILE+' bras immobile'],
    ["Pression moyenne à l'arrivée du bras",'% du pic',pct.length?Math.round(pct.reduce(function(a,b){return a+b},0)/pct.length)+' (moyenne sur les tirs où le bras monte)':'—'],
    [],['LES FEUILLES','',''],
    ['Mesures','',"Une ligne par mesure : pression de l'index, angle et vitesse du bras, pression des 4 doigts sur la crosse."],
    ['Tirs','',"Une ligne par tir : verdict d'appui, instants clés, pression à l'arrivée du bras et état de la prise de la crosse juste avant le coup."],
    ['Parametres','',"Tous les seuils utilisés pour calculer les verdicts. À noter avec les résultats : un autre réglage donnerait d'autres verdicts."],
    [],['LES VERDICTS','',''],
    ['Appui anticipé','vert',"La pression à l'arrivée du bras vaut "+P.appui_anticipe_a_partir_de_pct+" % du pic ou plus : l'appui a commencé pendant la montée du bras (bonne technique)."],
    ['Limite','orange','Entre '+P.appui_tardif_sous_pct+' % et '+P.appui_anticipe_a_partir_de_pct+" % : l'appui démarre tard dans la montée."],
    ["Appui à l'arrivée du bras",'rouge','Moins de '+P.appui_tardif_sous_pct+' % : le tireur monte le bras puis appuie une fois arrivé sur la cible (à corriger).'],
    ['Bras immobile','gris','Le bras ne monte pas (vitesse sous '+P.vitesse_bras_min_deg_s+" °/s) avant le tir : le tir n'est pas analysé."]];
  var mh=['temps_s','pression_index_g','angle_bras_deg','angle_bras_brut_deg','vitesse_bras_deg_s','paume_g','majeur_g','annulaire_g','auriculaire_g','tir','montee_bras_tir_n'];
  var mes=[mh];
  for(var i=0;i<N;i++)mes.push([rd(s.t[i],3),rd(s.index[i],1),rd(res.angle[i],2),rd(s.angle_brut[i],2),rd(res.vitesse[i],2),rd(s.paume[i],1),rd(s.majeur[i],1),rd(s.annulaire[i],1),rd(s.auriculaire[i],1),res.tir[i]||null,res.montee[i]||null]);
  var th=['tir_n','t_depart_s','pic_pression_g','verdict','code_verdict','debut_montee_bras_s','arrivee_bras_s','duree_montee_s','debut_appui_s','decalage_appui_vs_bras_s','pression_a_arrivee_g','pression_a_arrivee_pct','prise_globale'];
  DOIGTS.forEach(function(d){th.push(d+'_moyenne_g')});DOIGTS.forEach(function(d){th.push(d+'_variation_pct')});DOIGTS.forEach(function(d){th.push(d+'_etat')});
  var dec={t_depart_s:3,debut_montee_bras_s:3,arrivee_bras_s:3,duree_montee_s:3,debut_appui_s:3,decalage_appui_vs_bras_s:3};
  var ti=[th].concat(res.tirs.map(function(r){return th.map(function(k){var v=r[k];return typeof v==='number'?rd(v,dec[k]||1):(v==null?null:v)})}));
  var pa=[['parametre','valeur','unite','explication'],['source',simu?'Simulation':'Capteur','',simu?'Données simulées, pas un vrai tireur.':'Mesures du capteur TriggerPressure.']].concat(PARAMS.map(function(q){return [q[0],P[q[0]],q[2],q[3]]}));
  var head=function(r){return r===0};
  var names=['Lisez-moi','Mesures','Tirs','Parametres'],sheets=[sheetXml(lis,function(r){return r===0||r===3||r===13||r===18}),sheetXml(mes,head),sheetXml(ti,head),sheetXml(pa,head)];
  var files=[
   ['[Content_Types].xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+names.map(function(n,i){return '<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'}).join('')+'</Types>'],
   ['_rels/.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
   ['xl/workbook.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>'+names.map(function(n,i){return '<sheet name="'+xe(n)+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>'}).join('')+'</sheets></workbook>'],
   ['xl/_rels/workbook.xml.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+names.map(function(n,i){return '<Relationship Id="rId'+(i+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>'}).join('')+'<Relationship Id="rId9" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
   ['xl/styles.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>']
  ];
  sheets.forEach(function(x,i){files.push(['xl/worksheets/sheet'+(i+1)+'.xml',x])});
  return zip(files);
}

/* ---------- Simulateur ---------- */
/* Produit des échantillons déjà convertis : {t, index, paume, majeur, annulaire, auriculaire, angle} */
function Simulateur(freq){
  this.f=freq||100;this.t=0;this.cycle=null;this.base=[150,100,90,55];
}
function smooth(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
function rnd(a,b){return a+Math.random()*(b-a)}
Simulateur.prototype.nouveauCycle=function(t0,prev){
  var r=Math.random(),type=r<0.45?'ANTICIPE':r<0.6?'LIMITE':r<0.85?'TARDIF':'IMMOBILE';
  var c={t0:t0,type:type,repos:rnd(1.2,2),montee:rnd(1,1.5),tenue:rnd(0.8,1.6),apres:0.7,descente:1.0,bas:prev?prev.bas:rnd(-24,-20),haut:rnd(-8,-4),pic:rnd(560,680)};
  c.tUp=c.t0+c.repos;c.tArr=c.tUp+c.montee;c.tDep=c.tArr+c.tenue;
  if(type==='ANTICIPE'){c.tApp=c.tUp+c.montee*rnd(0.25,0.55)}
  else if(type==='LIMITE'){c.tApp=c.tArr-c.montee*rnd(0.14,0.24)}
  else if(type==='TARDIF'){c.tApp=c.tArr+rnd(0.15,0.4)}
  else{c.tApp=c.tDep-rnd(0.8,1.2)}
  if(type!=='IMMOBILE'&&c.tApp>c.tDep-0.3)c.tDep=c.tApp+rnd(0.5,0.8);
  c.tFin=c.tDep+c.apres+c.descente;
  var g=Math.random();c.prise=g<0.6?'ok':g<0.85?'instable':'serre';
  c.ph=rnd(0,6);
  return c;
};
Simulateur.prototype.ech=function(){
  var dt=1/this.f;this.t+=dt;var t=this.t;
  if(!this.cycle||t>this.cycle.tFin)this.cycle=this.nouveauCycle(t,this.cycle);
  var c=this.cycle,ang,pr=0;
  if(c.type==='IMMOBILE')ang=c.bas+Math.sin(t*5)*0.15;
  else if(t<c.tUp)ang=c.bas;
  else if(t<c.tArr)ang=c.bas+(c.haut-c.bas)*smooth((t-c.tUp)/c.montee);
  else if(t<c.tDep+c.apres)ang=c.haut+Math.sin(t*7)*0.25;
  else ang=c.haut+(c.bas-c.haut)*smooth((t-c.tDep-c.apres)/c.descente);
  if(t>=c.tApp&&t<c.tDep)pr=c.pic*Math.pow((t-c.tApp)/(c.tDep-c.tApp),1.15)*0.83;
  else if(t>=c.tDep&&t<c.tDep+0.18)pr=c.pic*(0.83+0.17*Math.sin((t-c.tDep)/0.18*Math.PI/2));
  else if(t>=c.tDep+0.18&&t<c.tDep+0.4)pr=c.pic*(1-(t-c.tDep-0.18)/0.22);
  pr=Math.max(0,pr+rnd(-2,2));
  var mul=1,osc=0;
  if(t>c.tUp-0.5&&t<c.tDep+0.5){if(c.prise==='serre')mul=2.6;if(c.prise==='instable')osc=0.16*Math.sin((t+c.ph)*5)}
  var s={t:t,index:pr,angle:ang+rnd(-0.08,0.08)};
  var self=this;
  ['paume','majeur','annulaire','auriculaire'].forEach(function(d,i){var b=self.base[i]*(1+osc*(i?1:0.4))*(i===3&&mul>1?1:mul);s[d]=Math.max(0,b*(1+rnd(-0.01,0.01)))});
  return s;
};

/* ---------- Capteur Bluetooth ---------- */
var UUID={service:'7e1f0001-5c2b-4b8e-9a1d-6d3f2b9c0a01',mesures:'7e1f0002-5c2b-4b8e-9a1d-6d3f2b9c0a01',controle:'7e1f0003-5c2b-4b8e-9a1d-6d3f2b9c0a01'};
function Capteur(){this.dev=null;this.ctrl=null;this.onSample=null;this.onBattery=null;this.onDisconnect=null;this.seq=null;this.pertes=0;this.lastUs=null;this.offset=0}
Capteur.prototype.connecter=function(freq){
  var self=this;
  return navigator.bluetooth.requestDevice({filters:[{services:[UUID.service]}],optionalServices:['battery_service']}).then(function(dev){
    self.dev=dev;dev.addEventListener('gattserverdisconnected',function(){if(self.onDisconnect)self.onDisconnect()});
    return dev.gatt.connect();
  }).then(function(gatt){
    self.gatt=gatt;
    return gatt.getPrimaryService(UUID.service).then(function(svc){
      return Promise.all([svc.getCharacteristic(UUID.mesures),svc.getCharacteristic(UUID.controle)]);
    }).then(function(ch){
      self.ctrl=ch[1];
      ch[0].addEventListener('characteristicvaluechanged',function(e){self.paquet(e.target.value)});
      return ch[0].startNotifications();
    }).then(function(){
      return gatt.getPrimaryService('battery_service').then(function(b){return b.getCharacteristic('battery_level')}).then(function(c){
        c.addEventListener('characteristicvaluechanged',function(e){if(self.onBattery)self.onBattery(e.target.value.getUint8(0))});
        return c.readValue().then(function(v){if(self.onBattery)self.onBattery(v.getUint8(0));return c.startNotifications()});
      }).catch(function(){});
    }).then(function(){return self.envoyer([2,freq&0xFF,freq>>8])}).then(function(){return self.envoyer([1])}).then(function(){return self.dev.name||'TriggerPressure'});
  });
};
Capteur.prototype.envoyer=function(b){return this.ctrl?this.ctrl.writeValue(new Uint8Array(b)):Promise.resolve()};
Capteur.prototype.deconnecter=function(){var self=this;return this.envoyer([0]).catch(function(){}).then(function(){if(self.dev&&self.dev.gatt.connected)self.dev.gatt.disconnect()})};
Capteur.prototype.paquet=function(v){
  var n=v.getUint8(0),seq=v.getUint8(1);
  if(this.seq!==null&&((this.seq+1)&0xFF)!==seq)this.pertes+=((seq-this.seq-1)&0xFF);
  this.seq=seq;
  for(var i=0;i<n;i++){
    var o=2+i*26;if(o+26>v.byteLength)break;
    var us=v.getUint32(o,true);
    if(this.lastUs!==null&&us<this.lastUs&&this.lastUs-us>2147483648)this.offset+=4294967296;
    this.lastUs=us;
    var raw=[];for(var k=0;k<5;k++)raw.push(v.getUint16(o+4+k*2,true));
    var acc=[v.getInt16(o+14,true)/1000,v.getInt16(o+16,true)/1000,v.getInt16(o+18,true)/1000];
    var gyr=[v.getInt16(o+20,true)/10,v.getInt16(o+22,true)/10,v.getInt16(o+24,true)/10];
    if(this.onSample)this.onSample((us+this.offset)/1e6,raw,acc,gyr);
  }
};

window.TPCore={PARAMS:PARAMS,defaults:defaults,CAPTEURS:CAPTEURS,DOIGTS:DOIGTS,conductance:conductance,grams:grams,fit:fit,CAL_DEFAUT:CAL_DEFAUT,
  BRAS_DEFAUT:BRAS_DEFAUT,brasDepuisPoses:brasDepuisPoses,Fusion:Fusion,analyse:analyse,buildXlsx:buildXlsx,Simulateur:Simulateur,Capteur:Capteur,UUID:UUID,
  bluetoothOk:function(){return !!(navigator.bluetooth&&navigator.bluetooth.requestDevice)}};
})();
