/* MonTirSportif – site Pistolet : fonctionnement hors connexion (application installable).
   À chaque modification importante du site, augmenter VERSION pour que les téléphones récupèrent la nouvelle version. */
var VERSION = 'mts-pistol-2026-12-24-mlaic6-steyr-k12vis-detente2b-roles-fpm-spb-marques-tutovisee-reglements-regler-tutoanim-pose-tutodetente-regl2-pointdur-plein-culasse-zones-peson-barre-pardini4-charte-steyr4-morini4-pardini6l-marques6l-zones6l-zonesmorini6l-etiq-fwb-fwbtuto-logomorini-led200-walther-hammerli-pardintro-fwb6l-walther6l-detentevideo2-vtheque3-voix11-sans-activite-anciens-quizd-trad-sensdetente-pardinivideo2-trophaut-qcmvideo-clarityinsc-stabpiece6l-morinitab-viseevideo-toohigh-6l-trophautanim6l-vdeesit-vpt-visee6l-lachervideo-vosens6l-lachervideo6l-erreursvideo6l-acteursvideo-tenuevideo-vtheque41-tenue6l-fwbvideo6l-video13-poignet6l-videode12';
var PRECACHE = [
  "js/timer-commun.js?v=1",
  "./",
  "img/icones.svg",
  "index.html",
  "outils.html",
  "minuteries-de-tir.html",
  "test-reactivite.html",
  "chrono-tsv.html",
  "carnet-de-seance.html",
  "ma-categorie.html",
  "timer-match.html",
  "feuille-de-match.html",
  "ma-progression.html",
  "mon-plan-de-saison.html",
  "sequence-de-tir.html",
  "sequence-exercice.html",
  "annonce.html",
  "js/annonce.js?v=20261211a",
  "faire-le-point.html",
  "regler-son-pistolet.html",
  "reglage-clics.html",
  "js/tuto-anime.js?v=5",
  "js/trop-haut-anime.js?v=2",
  "js/clics-zones.js?v=8",
  "platine-detente.html",
  "js/platine-detente.js?v=20261226s",
  "js/platine-detente-tr.js?v=20261217e2",
  "analyse-match.html",
  "infos-pratiques.html",
  "disciplines.html",
  "questions-frequentes.html",
  "installer-appli.html",
  "offline.html",
  "en/offline.html",
  "it/offline.html",
  "de/offline.html",
  "es/offline.html",
  "pt/offline.html",
  "css/site.css?v=20261213stab2",
  "fonts/inter-latin-400-normal.woff2",
  "img/app/icone-192-v2.png",
  "img/app/icone-512-v2.png",
  "img/coeur.png",
  "img/fromage-suisse-tir.svg",
  "img/fromage-suisse.svg",
  "img/logo.webp",
  "img/picto-pistolet-fftir.webp",
  "img/sportquantum.webp",
  "js/analyse-match.js?v=20261211type",
  "js/fiche-observation-data.js?v=20261125r",
  "js/fiche-observation.js?v=20261125r",
  "js/footer-commun.js",
  "js/voix-commune.js?v=12",
  "js/listen.js?v=20261207pt",
  "js/nav.js",
  "js/nav.js?v=20261224mlaic6",
  "js/routes.js",
  "js/search-index.js",
  "js/search.js?v=20261207ptq14",
  "js/sequence-de-tir.js?v=20261202exp",
  "js/share.js?v=20261213stabq14",
  "js/sq-analyse.js?v=20261128zoom",
  "js/vendor/jspdf.plugin.autotable.min.js",
  "js/vendor/jspdf.umd.min.js",
  "manifest.webmanifest",
  "fonts/barlow-condensed-latin-600-normal.woff2",
  "fonts/barlow-condensed-latin-700-normal.woff2",
  "fonts/inter-latin-500-normal.woff2",
  "fonts/inter-latin-600-normal.woff2"
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return Promise.all(PRECACHE.map(function (u) {
      return c.add(new Request(u, { cache: 'reload' })).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('mts-pistol-') === 0 && k !== VERSION; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function fromCache(req) {
  return caches.match(req).then(function (r) { return r || caches.match(req, { ignoreSearch: true }); });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return; /* Google, YouTube… : jamais interceptés */

  /* Pages : réseau d'abord (pour avoir la dernière version), sinon la copie enregistrée */
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(function (res) {
      if (res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
      return res;
    }).catch(function () {
      return fromCache(req).then(function (r) { return r || caches.match(url.pathname.indexOf('/it/') >= 0 ? 'it/offline.html' : url.pathname.indexOf('/es/') >= 0 ? 'es/offline.html' : url.pathname.indexOf('/de/') >= 0 ? 'de/offline.html' : url.pathname.indexOf('/pt/') >= 0 ? 'pt/offline.html' : url.pathname.indexOf('/en/') >= 0 ? 'en/offline.html' : 'offline.html'); });
    }));
    return;
  }

  /* Fichiers (CSS, JS, images, polices) : la copie enregistrée tout de suite, mise à jour en arrière-plan */
  if (/\.(pdf|mp4)$/i.test(url.pathname)) return; /* gros documents : pas enregistrés */
  /* Une adresse exacte déjà enregistrée sert tout de suite. Une nouvelle adresse (ex. site.css?v=nouvelle)
     passe par le réseau : changer le ?v= d'un fichier le met donc à jour immédiatement. */
  e.respondWith(caches.match(req).then(function (cached) {
    var net = fetch(req).then(function (res) {
      if (res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
      return res;
    });
    if (cached) { net.catch(function () {}); return cached; }
    return net.catch(function () { return caches.match(req, { ignoreSearch: true }); });
  }));
});
