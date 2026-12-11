/* MonTirSportif – pied de page commun à TOUS les sites (pistol, prep, rifle, edt, sq, thot, tar, handi, club, actu).
   C'est le seul fichier à modifier pour changer, sur tous les sites à la fois :
   la liste des sites, les liens légaux, les domaines, les réseaux sociaux, le partenaire et l'avertissement.
   Chaque page le charge depuis https://pistol.montirsportif.com/js/footer-commun.js
   et l'affiche dans <div id="mts-footer-commun"> (le contenu de secours de ce bloc reste visible si le script ne se charge pas). */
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
    ['club', L('Site Club', 'Club site')],
    ['actu', L('Site Actu', 'Actu site')]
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

  function build() {
    var el = document.getElementById('mts-footer-commun');
    if (!el || el.dataset.done) return;
    el.dataset.done = '1';

    var sites = SITES.map(function (s) {
      return s[0] === ici
        ? '<b aria-current="true">' + s[1] + '</b>'
        : ext('https://' + s[0] + '.montirsportif.com/', s[1]);
    });
    var legal = LEGAL.map(function (l) { return '<a href="' + l[0] + '">' + l[1] + '</a>'; });
    var dom = DOMAINES.map(function (d) { return ext(d[0], d[1]); });
    var res = RESEAUX.map(function (r) { return ext(r[0], r[1]); });

    el.innerHTML =
      row(sites) +
      row(legal.concat(dom)) +
      row(res) +
      '<p class="foot-sub"><a class="yt-sub" href="https://www.youtube.com/@montirsportif?sub_confirmation=1" target="_blank" rel="noopener">' + YT_ICO + L('S\'abonner à la chaîne YouTube', 'Subscribe to the YouTube channel') + '</a></p>' +
      '<p class="foot-partner">' + L('Partenaire principal', 'Main partner') + '<br>' + ext('https://sportquantum.com/', '<img src="' + BASE + 'img/sportquantum.png" alt="Sport Quantum">') + '</p>' +
      L('<p style="margin-top:1rem">Ce site est un support pédagogique : il ne remplace pas l\'encadrement d\'un entraîneur diplômé. (<a href="' + BASE + 'entraineurs.html">Mon entraîneur</a>)</p>',
        '<p style="margin-top:1rem">This site is a learning resource: it does not replace guidance from a qualified coach. (<a href="' + BASE + 'entraineurs.html">My coach, in French</a>)</p>');
  }

  /* Activité des sites : tableau (sites × langues) chargé seulement à l'ouverture.
     Données et script sur le site Préparation (mise à jour chaque nuit depuis Google Analytics). */
  function activite(el) {
    var lg = (document.documentElement.getAttribute('lang') || 'fr').slice(0, 2).toLowerCase();
    var lib = { fr: 'Activité des sites MonTirSportif', en: 'MonTirSportif site activity', de: 'Aktivität der MonTirSportif-Websites',
      es: 'Actividad de los sitios MonTirSportif', it: 'Attività dei siti MonTirSportif', pt: 'Atividade dos sites MonTirSportif' }[lg] || 'Activité des sites MonTirSportif';
    var d = document.createElement('details');
    d.className = 'mts-act-foot';
    d.style.cssText = 'margin:1rem auto 0;max-width:760px;text-align:left';
    d.innerHTML = '<summary style="cursor:pointer;text-align:center">' + lib + '</summary><div data-mts-activite></div>';
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      if (window.mtsActivite) return window.mtsActivite();
      if (document.getElementById('mts-act-js')) return;
      var sc = document.createElement('script');
      sc.id = 'mts-act-js'; sc.src = 'https://prep.montirsportif.com/js/activite.js?v=2'; sc.defer = true;
      document.head.appendChild(sc);
    });
    el.appendChild(d);
  }

  var build0 = build;
  build = function () {
    var el = document.getElementById('mts-footer-commun');
    var deja = el && el.dataset.done;
    build0();
    if (el && !deja && el.dataset.done) activite(el);
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
