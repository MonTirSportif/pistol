/* MonTirSportif – pied de page commun à TOUS les sites (pistol, rifle, edt, sq, thot, tar, handi, club, actu).
   C'est le seul fichier à modifier pour changer, sur tous les sites à la fois :
   la liste des sites, les liens légaux, les domaines, les réseaux sociaux, le partenaire et l'avertissement.
   Chaque page le charge depuis https://pistol.montirsportif.com/js/footer-commun.js
   et l'affiche dans <div id="mts-footer-commun"> (le contenu de secours de ce bloc reste visible si le script ne se charge pas). */
(function () {
  var BASE = 'https://pistol.montirsportif.com/';

  /* [sous-domaine, libellé] – dans l'ordre d'affichage */
  var SITES = [
    ['pistol', 'Site Pistolet'],
    ['rifle', 'Site Carabine'],
    ['edt', 'Site École de tir'],
    ['sq', 'SQ'],
    ['thot', 'Site Thot'],
    ['tar', 'Site TAR'],
    ['handi', 'Site Handi'],
    ['club', 'Site Club'],
    ['actu', 'Site Actu']
  ];

  var LEGAL = [
    [BASE + 'mentions-legales.html', 'Mentions légales'],
    [BASE + 'confidentialite.html', 'Confidentialité et cookies'],
    [BASE + 'installer-appli.html', '📲 Installer l’appli']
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
      '<p class="foot-sub"><a class="yt-sub" href="https://www.youtube.com/@montirsportif?sub_confirmation=1" target="_blank" rel="noopener">' + YT_ICO + 'S\'abonner à la chaîne YouTube</a></p>' +
      '<p class="foot-partner">Partenaire principal<br>' + ext('https://sportquantum.com/', '<img src="' + BASE + 'img/sportquantum.png" alt="Sport Quantum">') + '</p>' +
      '<p style="margin-top:1rem">Ce site est un support pédagogique : il ne remplace pas l\'encadrement d\'un entraîneur diplômé. (<a href="' + BASE + 'entraineurs.html">Mon entraîneur</a>)</p>';
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
