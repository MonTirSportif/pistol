/* MonTirSportif – pied de page commun à TOUS les sites (pistol, prep, rifle, edt, sq, thot, tar, handi, juge, qcm, secu, club, mlaic, actu).
   Ses couleurs suivent la feuille de style commune (css/mts-commun.css) : --mts-lien est la couleur du site.
   C'est le seul fichier à modifier pour changer, sur tous les sites à la fois :
   la liste des sites, les liens légaux, les domaines, les réseaux sociaux, le partenaire et l'avertissement.
   Chaque page le charge depuis https://pistol.montirsportif.com/js/footer-commun.js
   et l'affiche dans <div id="mts-footer-commun"> (le contenu de secours de ce bloc reste visible si le script ne se charge pas). */
/* ---------- Microsoft Clarity, pour tous les sites à la fois ----------
   Un seul projet Clarity pour tous les sites : coller son identifiant ci-dessous (clarity.microsoft.com > Paramètres > Installation).
   Tant que CLARITY_ID est vide, Clarity n'est pas chargé.
   Sans cookies : consentement « refusé » envoyé à Clarity (aucun cookie déposé) ; désactiver aussi les cookies dans les paramètres du projet.
   Données personnelles masquées : champs mail et mot de passe, compte MonTirSportif (Mon espace), groupe SQ Air, ligne de synchronisation de Mes séries.
   Pas de Clarity si le navigateur envoie le signal Global Privacy Control, ni dans les cadres (ponts du guide), ni hors des sites montirsportif.com.
   Pas de Clarity non plus sur les pages d'inscription aux matchs du site prov.
   Voir la page Confidentialité (pistol) et la page Chartes (guide). */
(function () {
  var CLARITY_ID = 'vol43abit4';
  if (!CLARITY_ID || window.clarity || window.top !== window.self) return;
  if (!/(^|\.)montirsportif\.com$/.test(location.hostname)) return;
  if (navigator.globalPrivacyControl === true) return;
  /* inscriptions aux matchs (prov) : noms, licences et coordonnées de tireurs affichés après le chargement, donc jamais de Clarity */
  if (location.hostname === 'prov.montirsportif.com' && /^\/inscription/.test(location.pathname)) return;
  try {
    var PRIVE = 'input[type=email],input[type=password],#me-compte,#me-groupe,#me-cdf,#sqg-app,#pdt-sync,#pw-in,[data-mts-prive]';
    Array.prototype.forEach.call(document.querySelectorAll(PRIVE), function (el) { el.setAttribute('data-clarity-mask', 'true'); });
  } catch (e) {}
  (function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
    t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
    y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
  })(window, document, 'clarity', 'script', CLARITY_ID);
  window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
  window.clarity('set', 'site', location.hostname.split('.')[0]);
  window.clarity('set', 'langue', (document.documentElement.getAttribute('lang') || 'fr').slice(0, 2));
})();

/* ---------- GoatCounter, mesure d'audience de tous les sites ----------
   Un seul compte (montirsportif.goatcounter.com) pour tous les sites ; chaque page vue est comptée sous la forme
   domaine + chemin (pistol.montirsportif.com/index.html). Sans cookies ni donnée personnelle : pas de bandeau.
   Chargé ici une seule fois pour toutes les pages qui affichent le pied de page commun ; ne pas ajouter de balise
   GoatCounter dans les pages. Une page qui en a déjà une (pages du guide) n'est pas comptée deux fois.
   Pas de comptage dans les cadres (ponts du guide) ni hors des sites montirsportif.com. Voir la page Chartes (guide). */
(function () {
  if (window.top !== window.self) return;
  if (!/(^|\.)montirsportif\.com$/.test(location.hostname)) return;
  if (document.querySelector('script[data-goatcounter]')) return;
  window.goatcounter = window.goatcounter || { path: function (p) { return location.host + p; } };
  var s = document.createElement('script');
  s.async = true;
  s.setAttribute('data-goatcounter', 'https://montirsportif.goatcounter.com/count');
  s.src = 'https://gc.zgo.at/count.js';
  document.head.appendChild(s);
})();

(function () {
  var BASE = 'https://pistol.montirsportif.com/';
  /* Pages en anglais (<html lang="en">, par exemple sq.montirsportif.com/en/) : pied de page en anglais */
  var EN = /^(en|es|pt)\b/i.test(document.documentElement.getAttribute('lang') || '');
  var LD = /^pt\b/i.test(document.documentElement.getAttribute('lang') || '') ? 'pt/' : 'en/';
  function L(fr, en) { return EN ? en : fr; }

  /* [sous-domaine, libellé] – dans l'ordre d'affichage */
  var SITES = [
    ['pistol', L('Site Pistolet', 'Pistol site')],
    ['prep', L('Site Préparation', 'Preparation site')],
    ['rifle', L('Site Carabine', 'Rifle site')],
    ['edt', L('Site École de tir', 'Shooting School site')],
    ['sq', 'SQ'],
    ['thot', L('Site Thot', 'Thot site')],
    ['tar', L('Site TAR', 'TAR site')],
    ['handi', L('Site Handi', 'Handi site')],
    ['juge', L('Site Juge', 'Referee site')],
    ['qcm', L('Site QCM', 'QCM site')],
    ['secu', L('Site Sécurité', 'Safety site')],
    ['club', L('Site Club', 'Club site')],
    ['iau', L('Site Arbalète', 'Crossbow site')],
    ['mlaic', L('Site Armes anciennes', 'Muzzle-loading site')],
    ['prov', L('Site Prov', 'Prov site')],
    ['actu', L('Site Actu', 'Actu site')],
    ['guide', L('Le guide', 'The guide')]
  ];

  var LEGAL = [
    [BASE + (EN ? LD : '') + 'mentions-legales.html', L('Mentions légales', 'Legal notice')],
    [BASE + (EN ? LD : '') + 'confidentialite.html', L('Confidentialité et cookies', 'Privacy and cookies')],
    [BASE + (EN ? LD : '') + 'installer-appli.html', L('📲 Installer l’appli', '📲 Install the app')]
  ];

  var DOMAINES = [
    ['https://www.montirsportif.fr/', 'montirsportif.fr'],
    ['https://www.montirsportif.com/', 'montirsportif.com'],
    ['https://entrainement.montirsportif.fr/', 'entrainement.montirsportif.fr']
  ];

  var RESEAUX = [
    ['https://www.youtube.com/@montirsportif', 'YouTube'],
    ['https://www.facebook.com/montirsportif', 'Facebook'],
    ['https://www.instagram.com/montirsportif/', 'Instagram'],
    ['https://www.tiktok.com/@montirsportif', 'TikTok']
  ];

  var YT_ICO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .6 12a31 31 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-4.8 31 31 0 0 0-.4-4.8zM9.7 15.1V8.9l5.8 3.1z"/></svg>';

  var ici = (location.hostname.split('.')[0] || '').toLowerCase();

  function ext(href, txt) {
    return '<a href="' + href + '" target="_blank" rel="noopener">' + txt + '</a>';
  }
  function row(items) { return '<p class="foot-links">' + items.join(' · ') + '</p>'; }


  /* ---------- Nouveau pied de page « visuel » (essai : sites listés dans V2) ----------
     Un seul pied de page en quatre blocs : identité, ce site, les sites MonTirSportif (pictogrammes),
     nous suivre, puis partenaire et mentions. En 6 langues, selon <html lang>. */
  var V2 = ['pistol', 'prep', 'rifle', 'edt', 'sq', 'tar', 'handi', 'juge', 'qcm', 'secu', 'club', 'mlaic', 'actu', 'thot', 'guide'];
  var LG6 = ['fr', 'en', 'de', 'es', 'it', 'pt'];
  var lg6 = (document.documentElement.getAttribute('lang') || 'fr').slice(0, 2).toLowerCase();
  var li6 = Math.max(0, LG6.indexOf(lg6)); if (LG6.indexOf(lg6) < 0) lg6 = 'fr';
  var PIC = 'https://guide.montirsportif.com/img/sites/';
  var TRAD = ['pistol', 'prep', 'rifle', 'sq', 'iau', 'secu'];
  var S6 = [
    ['guide', 'https://guide.montirsportif.com/img/coeur.png', ['Le guide', 'The guide', 'Wegweiser', 'La guía', 'La guida', 'O guia']],
    ['pistol', PIC + 'picto-pistolet-fftir.png', ['Pistolet', 'Pistol', 'Pistole', 'Pistola', 'Pistola', 'Pistola']],
    ['prep', PIC + 'picto-prep.png', ['Préparation', 'Preparation', 'Vorbereitung', 'Preparación', 'Preparazione', 'Preparação']],
    ['rifle', PIC + 'picto-carabine-fftir.png', ['Carabine', 'Rifle', 'Gewehr', 'Carabina', 'Carabina', 'Carabina']],
    ['edt', PIC + 'picto-edt.png', ['École de tir', 'Shooting school', 'Schießschule', 'Escuela de tiro', 'Scuola di tiro', 'Escola de tiro']],
    ['sq', PIC + 'picto-sq.png', ['SQ', 'SQ', 'SQ', 'SQ', 'SQ', 'SQ']],
    ['tar', PIC + 'picto-tar-fftir.png', ['TAR', 'TAR', 'TAR', 'TAR', 'TAR', 'TAR']],
    ['handi', PIC + 'picto-handy.png', ['Handi', 'Para shooting', 'Para-Schießen', 'Para-tiro', 'Para-tiro', 'Para-tiro']],
    ['juge', PIC + 'picto-juge.png', ['Juge', 'Refereeing', 'Kampfrichter', 'Arbitraje', 'Arbitraggio', 'Arbitragem']],
    ['qcm', PIC + 'picto-qcm.png', ['QCM', 'MCQ', 'Quiz', 'Test', 'Quiz', 'Quiz']],
    ['secu', PIC + 'picto-secu.png', ['Sécurité', 'Safety', 'Sicherheit', 'Seguridad', 'Sicurezza', 'Segurança']],
    ['club', PIC + 'picto-club.png', ['Club', 'Club', 'Verein', 'Club', 'Club', 'Clube']],
    ['iau', PIC + 'picto-arbalete.png', ['Arbalète', 'Crossbow', 'Armbrust', 'Ballesta', 'Balestra', 'Besta']],
    ['mlaic', PIC + 'picto-mlaic.png', ['Armes anciennes', 'Muzzle-loading', 'Vorderlader', 'Avancarga', 'Avancarica', 'Antecarga']],
    ['prov', PIC + 'picto-prov.png', ['Prov', 'Prov', 'Prov', 'Prov', 'Prov', 'Prov']],
    ['thot', PIC + 'picto-thot.png', ['Thot', 'Thot', 'Thot', 'Thot', 'Thot', 'Thot']],
    ['actu', PIC + 'picto-actu.png', ['Actu', 'News', 'News', 'Noticias', 'Notizie', 'Notícias']]
  ];
  var T6 = {
    devise: ['La passion du tir et du partage', 'A passion for shooting and for sharing', 'Leidenschaft für das Schießen und das Teilen', 'La pasión por el tiro y por compartir', 'La passione per il tiro e per la condivisione', 'A paixão pelo tiro e pela partilha'],
    ce: ['Ce site', 'This site', 'Diese Website', 'Este sitio', 'Questo sito', 'Este site'],
    sites: ['Les sites MonTirSportif', 'The MonTirSportif sites', 'Die MonTirSportif-Websites', 'Los sitios MonTirSportif', 'I siti MonTirSportif', 'Os sites MonTirSportif'],
    frs: ['En français seulement', 'In French only', 'Nur auf Französisch', 'Solo en francés', 'Solo in francese', 'Só em francês'],
    ici: ['vous êtes ici', 'you are here', 'Sie sind hier', 'está aquí', 'sei qui', 'está aqui'],
    suivre: ['Nous suivre', 'Follow us', 'Folgen Sie uns', 'Síganos', 'Seguici', 'Siga-nos'],
    ia: ['MonTirSportif se propulse à l’IA', 'MonTirSportif is powered by AI', 'MonTirSportif wird von KI angetrieben', 'MonTirSportif se impulsa con IA', 'MonTirSportif è spinto dall’IA', 'MonTirSportif é impulsionado pela IA'],
    appli: ['Installer l’appli', 'Install the app', 'App installieren', 'Instalar la app', 'Installa l’app', 'Instalar a app'],
    part: ['Partenaire principal', 'Main partner', 'Hauptpartner', 'Socio principal', 'Partner principale', 'Parceiro principal'],
    ml: ['Mentions légales', 'Legal notice', 'Impressum', 'Aviso legal', 'Note legali', 'Aviso legal'],
    acc: ['Accessibilité', 'Accessibility', 'Barrierefreiheit', 'Accesibilidad', 'Accessibilità', 'Acessibilidade'],
    conf: ['Confidentialité et cookies', 'Privacy and cookies', 'Datenschutz und Cookies', 'Privacidad y cookies', 'Privacy e cookie', 'Privacidade e cookies'],
    avert: ['Un support pédagogique, qui ne remplace pas un entraîneur diplômé.', 'A learning resource that does not replace a qualified coach.', 'Ein Lernangebot, das keinen qualifizierten Trainer ersetzt.', 'Un recurso pedagógico que no sustituye a un entrenador titulado.', 'Una risorsa didattica che non sostituisce un allenatore qualificato.', 'Um recurso pedagógico que não substitui um treinador qualificado.'],
    entr: ['Trouver un entraîneur', 'Find a coach', 'Einen Trainer finden', 'Encontrar un entrenador', 'Trovare un allenatore', 'Encontrar um treinador']
  };
  var ICO = {
    YouTube: '<path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .6 12a31 31 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-4.8 31 31 0 0 0-.4-4.8zM9.7 15.1V8.9l5.8 3.1z"/>',
    Facebook: '<path fill="currentColor" d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22z"/>',
    Instagram: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor"/>',
    TikTok: '<path fill="currentColor" d="M16.6 3c.4 2 1.7 3.5 3.9 3.8v3.1c-1.5 0-2.9-.4-4-1.2v6.4c0 3.5-2.6 5.9-5.8 5.9a5.8 5.8 0 0 1-1-11.5v3.2a2.7 2.7 0 1 0 1.9 2.6V3z"/>'
  };
  var CSS6 = '.mts-pied{max-width:62rem;margin:0 auto;text-align:left;color:var(--mut,#5a6676);font-size:.86rem}' +
    '.mts-pied .mp-id{display:flex;align-items:center;gap:.8rem;flex-wrap:wrap;margin-bottom:.4rem}.mts-pied .mp-id img{height:44px;width:auto}' +
    '.mts-pied .mp-id b{color:var(--txt,#1b2430)}.mts-pied .mp-id a{white-space:nowrap}' +
    '.mts-pied .mp-b{border-top:1px solid var(--line,#d3d9e1);padding:.85rem 0}' +
    '.mts-pied .mp-t{font-size:.72rem;font-weight:600;text-transform:uppercase;letter-spacing:.05em;margin:0 0 .5rem}' +
    '.mts-pied .mp-fr{margin:.9rem 0 .5rem}' +
    '.mts-pied .mp-pills{display:flex;flex-wrap:wrap;gap:.4rem}.mts-pied .mp-pills a{border:1px solid var(--line,#d3d9e1);border-radius:99px;padding:.2rem .7rem;text-decoration:none;color:var(--txt,#1b2430);background:var(--card,#fff)}' +
    '.mts-pied .mp-pills a:hover{border-color:var(--mts-lien,var(--acc,#e0601f));color:var(--mts-lien,var(--acc,#e0601f))}' +
    '.mts-pied .mp-sites{display:grid;grid-template-columns:repeat(auto-fill,minmax(5rem,1fr));gap:.45rem}' +
    '.mts-pied .mp-sites a,.mts-pied .mp-sites .mp-cur{display:flex;flex-direction:column;align-items:center;gap:.3rem;text-align:center;padding:.55rem .3rem;border-radius:12px;background:var(--card,#fff);border:1px solid var(--line,#d3d9e1);text-decoration:none;color:var(--txt,#1b2430);font-size:.8rem;line-height:1.2}' +
    '.mts-pied .mp-sites a:hover{border-color:var(--mts-lien,var(--acc,#e0601f))}.mts-pied .mp-sites img{width:34px;height:34px;border-radius:50%;object-fit:contain;background:#fff}' +
    '.mts-pied .mp-sites .mp-cur{border:2px solid var(--txt,#1b2430);font-weight:600}.mts-pied .mp-sites .mp-cur small{font-weight:400;color:var(--mut,#5a6676);font-size:.68rem}' +
    '.mts-pied .mp-sites .mp-g{border-color:var(--mts-lien,var(--acc,#e0601f))}' +
    '.mts-pied .mp-res{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap}.mts-pied .mp-res .mp-i{width:40px;height:40px;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;border:1px solid var(--line,#d3d9e1);background:var(--card,#fff);color:var(--txt,#1b2430)}' +
    '.mts-pied .mp-res .mp-i:hover{color:var(--mts-lien,var(--acc,#e0601f));border-color:var(--mts-lien,var(--acc,#e0601f))}.mts-pied .mp-res svg{width:20px;height:20px}' +
    '.mts-pied .mp-res .mp-ia{flex:1 1 auto;text-align:center;font-weight:600;color:var(--mts-lien,var(--acc,#e0601f));margin:0 .5rem}' +
    '.mts-pied .mp-res .mp-app{border:1px solid var(--line,#d3d9e1);border-radius:99px;padding:.35rem .85rem;text-decoration:none;color:var(--txt,#1b2430);background:var(--card,#fff)}' +
    '.mts-pied .mp-bas{border-top:1px solid var(--line,#d3d9e1);padding-top:.85rem;display:flex;gap:1rem;align-items:center;flex-wrap:wrap;font-size:.78rem}' +
    '.mts-pied .mp-bas img{height:26px;width:auto;vertical-align:middle}.mts-pied .mp-bas p{margin:.15rem 0}' +
    '.mts-pied .mp-sites .mts-lf{display:inline-block;width:14px;height:10px;margin-left:2px}.mts-pied .mp-sites .mts-lf svg{width:14px;height:10px}' +
    '@media(max-width:560px){.mts-pied .mp-sites{grid-template-columns:repeat(4,minmax(0,1fr))}.mts-pied .mp-sites a,.mts-pied .mp-sites .mp-cur{font-size:.72rem;padding:.45rem .2rem}.mts-pied .mp-res .mp-ia{flex-basis:100%;text-align:left;margin:.2rem 0}}';

  function traduit(s) { return s[0] === 'guide' || TRAD.indexOf(s[0]) >= 0; }

  function buildV2(el) {
    var foot = el.closest('footer') || el.parentNode;
    var p6 = lg6 === 'fr' ? '' : lg6 + '/';
    /* liens propres au site : ceux déjà présents dans son pied de page (hors bloc commun) */
    var propres = [];
    Array.prototype.forEach.call(foot.querySelectorAll('.foot-links a'), function (a) {
      if (el.contains(a) || /bensport/.test(a.href)) return;
      propres.push('<a href="' + a.getAttribute('href') + '">' + a.textContent.trim() + '</a>');
    });
    /* un site qui a sa propre page Accessibilité (secu) garde la sienne : pas de second lien */
    var propre = propres.some(function (x) { return /accessibilite\.html/.test(x); });
    var logo = foot.querySelector('.footlogo');
    var logoSrc = logo ? logo.getAttribute('src') : BASE + 'img/logo.webp';
    function carte(s) {
      var nom = s[2][li6];
      if (s[0] === ici) return '<span class="mp-cur" aria-current="true"><img src="' + s[1] + '" alt="" width="34" height="34">' + nom + '<small>' + T6.ici[li6] + '</small></span>';
      var url = s[0] === 'guide' ? 'https://guide.montirsportif.com/' + (lg6 === 'fr' ? '' : lg6 + '/') : 'https://' + s[0] + '.montirsportif.com/' + (TRAD.indexOf(s[0]) >= 0 ? p6 : '');
      return '<a href="' + url + '"' + (s[0] === 'guide' ? ' class="mp-g"' : '') + '><img src="' + s[1] + '" alt="" width="34" height="34">' + nom + '</a>';
    }
    /* hors français : les sites traduits d'abord, puis, sous un intertitre, ceux en français seulement (même règle que le sélecteur de site) */
    var sites = '<div class="mp-sites">' + (li6 ? S6.filter(traduit) : S6).map(carte).join('') + '</div>' +
      (li6 ? '<p class="mp-t mp-fr">' + T6.frs[li6] + '</p><div class="mp-sites">' + S6.filter(function (s) { return !traduit(s); }).map(carte).join('') + '</div>' : '');
    var res = RESEAUX.map(function (r) {
      return '<a class="mp-i" href="' + r[0] + '" target="_blank" rel="noopener" aria-label="' + r[1] + '" title="' + r[1] + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICO[r[1]] + '</svg></a>';
    }).join('');
    var html =
      '<div class="mts-pied">' +
      '<div class="mp-id"><img src="' + logoSrc + '" alt="MonTirSportif" width="700" height="449"><span><b>MonTirSportif</b> — ' + T6.devise[li6] + '<br><a href="mailto:contact@MonTirSportif.fr">contact@MonTirSportif.fr</a></span></div>' +
      (propres.length ? '<div class="mp-b"><p class="mp-t">' + T6.ce[li6] + '</p><div class="mp-pills">' + propres.join('') + '</div></div>' : '') +
      '<div class="mp-b"><p class="mp-t">' + T6.sites[li6] + '</p>' + sites + '</div>' +
      '<div class="mp-b"><p class="mp-t">' + T6.suivre[li6] + '</p><div class="mp-res">' + res + '<span class="mp-ia">' + T6.ia[li6] + '</span><a class="mp-app" href="' + BASE + p6 + 'installer-appli.html">📲 ' + T6.appli[li6] + '</a></div></div>' +
      '<div class="mp-bas"><a href="https://sportquantum.com/" target="_blank" rel="noopener" title="Sport Quantum">' + T6.part[li6] + ' <img src="' + BASE + 'img/sportquantum.png" alt="Sport Quantum" height="26"></a>' +
      '<div><p><a href="' + BASE + p6 + 'mentions-legales.html">' + T6.ml[li6] + '</a> · ' + (propre ? '' : '<a href="' + BASE + p6 + 'accessibilite.html">' + T6.acc[li6] + '</a> · ') + '<a href="' + BASE + p6 + 'confidentialite.html">' + T6.conf[li6] + '</a></p>' +
      '<p>' + T6.avert[li6] + ' <a href="' + 'https://prep.montirsportif.com/entraineurs.html">' + T6.entr[li6] + '</a></p></div></div>' +
      '</div>';
    if (!document.getElementById('mts-pied-css')) { var st = document.createElement('style'); st.id = 'mts-pied-css'; st.textContent = CSS6; document.head.appendChild(st); }
    /* le pied de page du site est remplacé en entier (son contenu reste dans le HTML pour les moteurs et sans JavaScript) */
    Array.prototype.forEach.call(foot.children, function (c) { if (c !== el && c.tagName !== 'SCRIPT') c.style.display = 'none'; });
    el.innerHTML = html;
  }

  function build() {
    var el = document.getElementById('mts-footer-commun');
    if (!el || el.dataset.done) return;
    el.dataset.done = '1';
    if (V2.indexOf(ici) >= 0 || /[?&]pied=v2\b/.test(location.search)) return buildV2(el);

    var sites = SITES.map(function (s) {
      return s[0] === ici
        ? '<b aria-current="true">' + s[1] + '</b>'
        : ext('https://' + s[0] + '.montirsportif.com/', s[1]);
    });
    /* même règle hors français : sites traduits (dans la langue de la page), puis ceux en français seulement */
    var ligne = function (s) {
      return s[0] === ici ? '<b aria-current="true">' + s[2][li6] + '</b>' : ext('https://' + s[0] + '.montirsportif.com/' + (traduit(s) ? lg6 + '/' : ''), s[2][li6]);
    };
    var rangs = !li6 ? row(sites) : row(S6.filter(traduit).map(ligne)) +
      '<p class="foot-links"><b>' + T6.frs[li6] + '</b> : ' + S6.filter(function (s) { return !traduit(s); }).map(ligne).join(' · ') + '</p>';
    var legal = LEGAL.map(function (l) { return '<a href="' + l[0] + '">' + l[1] + '</a>'; });
    legal.splice(1, 0, '<a href="' + BASE + (lg6 === 'fr' ? '' : lg6 + '/') + 'accessibilite.html">' + T6.acc[li6] + '</a>');
    var dom = DOMAINES.map(function (d) { return ext(d[0], d[1]); });
    var res = RESEAUX.map(function (r) { return ext(r[0], r[1]); });

    el.innerHTML =
      rangs +
      row(legal.concat(dom)) +
      row(res) +
      '<p class="foot-sub"><a class="yt-sub" href="https://www.youtube.com/@montirsportif?sub_confirmation=1" target="_blank" rel="noopener">' + YT_ICO + L('S\'abonner à la chaîne YouTube', 'Subscribe to the YouTube channel') + '</a></p>' +
      '<p class="foot-partner">' + L('Partenaire principal', 'Main partner') + '<br>' + ext('https://sportquantum.com/', '<img src="' + BASE + 'img/sportquantum.png" alt="Sport Quantum">') + '</p>' +
      L('<p style="margin-top:1rem">Ce site est un support pédagogique : il ne remplace pas l\'encadrement d\'un entraîneur diplômé. (<a href="' + 'https://prep.montirsportif.com/entraineurs.html">Mon entraîneur</a>)</p>',
        '<p style="margin-top:1rem">This site is a learning resource: it does not replace guidance from a qualified coach. (<a href="' + 'https://prep.montirsportif.com/entraineurs.html">My coach, in French</a>)</p>');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();

/* Favoris communs à tous les sites (bouton « ☆ Favori » et « ★ Mes favoris ») : le code vit dans le guide,
   https://guide.montirsportif.com/js/favoris-commun.js, et la liste est la même partout. */
(function () {
  if (/^guide\./.test(location.hostname) || document.getElementById('mts-favc-js')) return;
  var s = document.createElement('script'); s.id = 'mts-favc-js'; s.async = true;
  s.src = 'https://guide.montirsportif.com/js/favoris-commun.js?v=7';
  (document.head || document.documentElement).appendChild(s);
})();

/* En-tête : le menu principal ne doit jamais être coupé (charte de la barre du haut).
   S'il déborde, les boutons de droite passent d'abord en icônes seules (header.mts-compact) ;
   s'il déborde encore, le menu passe dans le bouton « Menu ☰ », comme sur téléphone (header.mts-burger).
   Commun à tous les sites ; le style est dans css/mts-commun.css. */
(function () {
  if (window.MTS_FIT_COMMUN) return; window.MTS_FIT_COMMUN = true;
  function fit() {
    var h = document.querySelector('header'), n = h && h.querySelector('#nav, .bar > nav');
    if (!h || !n || !h.querySelector('.burger')) return;
    h.classList.remove('mts-compact', 'mts-burger');
    if (getComputedStyle(n).display === 'none') return;
    if (n.scrollWidth > n.clientWidth + 1) h.classList.add('mts-compact');
    if (n.scrollWidth > n.clientWidth + 1) h.classList.add('mts-burger');
  }
  var t = 0; function plus_tard() { clearTimeout(t); t = setTimeout(fit, 60); }
  window.addEventListener('resize', plus_tard); window.addEventListener('load', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  function suivre() {
    var bar = document.querySelector('header .bar');
    if (bar && window.MutationObserver) new MutationObserver(plus_tard).observe(bar, { childList: true });
    fit();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', suivre); else suivre();
})();

/* La voix des outils (charte vocale) : js/voix-commune.js n'est chargé que sur ces pages, dans toutes les langues.
   Pour ajouter un outil : son nom ici et une ligne dans PAGES (js/voix-commune.js). L'école de tir et deux outils du site Arbalète ont leur propre voix. */
(function () {
  if (window.top !== window.self) return;
  var VOIX = {
    pistol: "chrono-tsv minuteries-de-tir timer-match platine-detente marque-pardini pardini-visees pardini-detente marque-steyr steyr-visees steyr-detente morini-visees morini-detente regler-son-pistolet walther-visees walther-detente hammerli-visees hammerli-detente feinwerkbau-reglages annonce sequence-de-tir sequence-exercice carnet-de-seance feuille-de-match analyse-match test-reactivite ma-progression mon-plan-de-saison reglage-clics ma-categorie faire-le-point lecteur-scatt triggerpressure-direct",
    rifle: "timer-match annonce ma-categorie",
    tar: "commandements sequenceur annonce controle-avant-match mes-scores reglages seance-initiation suivi-moniteur",
    prep: "simulateur-visee materiel-arme-detente cibles-hauteur fiche-evaluation fiche-observation ras-le-cut",
    qcm: "index qcm-fftir",
    mlaic: "minuterie commandements carnet-de-match",
    sq: "annonce analyser-seance analyse-match enregistrer-match mes-matchs comparer-matchs reglage-clics",
    handi: "annonce accessibilite-du-stand quiz-encadrant fiche-premier-accueil",
    iau: "carnet feuille-de-marque plan-de-saison ma-categorie",
    actu: "41e-cdf-edt-ras-le-cut 49e-cdf-ras-le-cut 49e-cdf-plan-de-tir mode-d-emploi-calendrier",
    juge: "quiz",
    secu: "check-lists fiche-presque-accident"
  };
  var p = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index', l = VOIX[location.hostname.split('.')[0]];
  if (!l || l.split(' ').indexOf(p) < 0) return;
  if (p === 'regler-son-pistolet' && !document.getElementById('trop-haut-anim')) return; /* l'animation n'est pas encore traduite partout */
  var s = document.createElement('script'); s.src = 'https://pistol.montirsportif.com/js/voix-commune.js?v=12'; document.head.appendChild(s);
})();
