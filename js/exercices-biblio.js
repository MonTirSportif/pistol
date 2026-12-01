/* Bibliothèque d'exercices — MonTirSportif
   Les exercices pratiques de « S'entraîner » (s-entrainer.html), au format de Ma séquence d'exercice :
   objectif, conditions, consignes notées à chaque tir, critère de réussite, évolution.
   f : obj, disc, cible, vol, temps, mat, moment, recup, crit, plus, moins, seuil, nses */
window.MTS_EXO_LIB = [
  /* ---------- Lâcher ---------- */
  { id: 'pression-continue', th: 'Lâcher', src: 'sx-lacher', n: 'La pression continue',
    f: { obj: 'Un lâcher progressif et continu.', disc: 'Pistolet, à sec', cible: 'Mur clair à la maison, ou carton blanc au pas de tir', mat: 'En appui ou non', moment: 'Échauffement ou séance à la maison',
      crit: 'Ressentir chacun des repères de la détente ; l’entraîneur observe la durée du lâcher', plus: 'Le faire debout, en position de tir, sans appui', moins: 'Arme posée, assis' },
    s: ['Appuyer le plus lentement possible jusqu’au départ', 'Sentir la pré-course', 'Sentir le point dur', 'Sentir le décrochage', 'Sentir la course après décrochage', 'Sentir la butée'] },
  { id: 'paliers', th: 'Lâcher', src: 'sx-lacher', n: 'Les paliers',
    f: { obj: 'Fractionner la pression sur la détente.', disc: 'Pistolet, à sec', cible: 'Mur clair à la maison, ou carton blanc au pas de tir', mat: 'En appui ou non', moment: 'Échauffement ou séance à la maison',
      crit: 'Le plus grand nombre de paliers avant le départ du coup', plus: 'Augmenter le nombre de paliers', moins: 'Deux ou trois paliers seulement' },
    s: ['Appuyer, puis marquer une pause', 'Reprendre la pression sans à-coup', 'Enchaîner les paliers jusqu’au départ', 'Aucun départ imprévu entre deux paliers'] },
  { id: 'aller-retour', th: 'Lâcher', src: 'sx-lacher', n: 'L’aller-retour',
    f: { obj: 'Maîtriser le point dur et la course de détente.', disc: 'Pistolet, à sec', cible: 'Mur clair à la maison, ou carton blanc au pas de tir', mat: 'En appui ou non', moment: 'Échauffement ou séance à la maison',
      crit: 'Le plus grand nombre d’allers-retours sans départ du coup', plus: 'Plus d’allers-retours, au plus près du départ', moins: 'Revenir plus tôt avant le départ' },
    s: ['Appuyer le plus loin possible sans faire partir le coup', 'Revenir sur le point dur', 'Recommencer sans départ du coup'] },
  { id: 'lacher-assis', th: 'Lâcher', src: 'lacher-carton-blanc', n: 'Lâcher sans déstabiliser l’arme (assis)',
    f: { obj: 'Faire partir le coup sans bouger l’arme.', disc: 'Pistolet', cible: 'Carton blanc', vol: 'Une dizaine de coups, à sec ou avec plomb', mat: 'Assis dans une position proche de celle debout, arme posée sur un coussin',
      plus: 'Passer debout (exercice suivant)', moins: 'À sec uniquement' },
    s: ['S’asseoir dans une position proche de celle debout, arme posée', 'Aligner le guidon dans le cran de mire', 'Garder l’attention sur le guidon', 'Le coup part sans modifier l’alignement'] },
  { id: 'lacher-debout', th: 'Lâcher', src: 'lacher-carton-blanc', n: 'Lâcher sans déstabiliser l’arme (debout)',
    f: { obj: 'Faire partir le coup sans bouger l’arme, en position de tir.', disc: 'Pistolet', cible: 'Carton blanc, puis visuel non zoné', vol: 'Une dizaine de coups sur chaque support', mat: 'Debout, en position de tir',
      crit: 'Le lâcher reste le même avec ou sans visuel', plus: 'Passer sur visuel classique', moins: 'Revenir assis, arme posée' },
    s: ['Prendre sa position de tir', 'Aligner le guidon dans le cran de mire', 'Garder l’attention sur le guidon', 'Le coup part sans modifier l’alignement', 'Le visuel ne change pas le geste'] },

  /* ---------- Échauffement ---------- */
  { id: 'echauffement-carton-blanc', th: 'Échauffement', src: 'echauffement-carton-blanc', n: 'S’échauffer sur carton blanc',
    f: { obj: 'Dérouler sa séquence de façon complète et reproductible, sans se soucier du score.', disc: 'Pistolet', cible: 'Carton blanc (cible électronique : Outils d’entraînement › Carton blanc)', vol: 'Environ 10 fois chaque phase, avec ou sans munition', moment: 'Début de séance',
      crit: 'Tout le geste est en place pour la séance' },
    s: ['Le lâcher : sentir la pulpe de l’index s’écraser progressivement sur la queue de détente', 'Lâcher et regard : regard sur le guidon pendant tout le lâcher', 'Lâcher, regard et poignet : poignet verrouillé'] },
  { id: 'echauffement-3-temps', th: 'Échauffement', src: 'sx-echauffement', n: 'L’échauffement pistolet en 3 temps, à sec',
    f: { obj: 'Mettre le geste en place, du doigt à la visée.', disc: 'Pistolet, à sec', cible: 'Plaque sans cible, puis dos d’une cible blanche, puis visuel non zoné', moment: 'Début de séance, après l’échauffement physique' },
    s: ['Le doigt (plaque sans cible) : attention sur l’action du doigt, lâcher progressif', 'Le regard (dos d’une cible blanche) : l’œil reste sur le guidon', 'L’arme ne réagit pas au départ du coup', 'La visée (visuel non zoné) : accepter le bougé dans la zone de visée', 'Respecter sa séquence de tir'] },

  /* ---------- Position ---------- */
  { id: 'construire-position', th: 'Position', src: 'sx-position', n: 'Construire sa position',
    f: { obj: 'Se sentir droit et stable, avec exigence.', disc: 'Pistolet', mat: 'Devant un miroir, en se filmant, ou à deux', crit: 'Pouvoir décrire chaque phase de sa position à voix haute', plus: 'Sans miroir, les yeux fermés au départ' },
    s: ['Se placer en position de tir sans relâcher l’exigence', 'Se sentir droit', 'Se sentir stable', 'Décrire chaque phase à voix haute'] },
  { id: 'les-pieds', th: 'Position', src: 'sx-position', n: 'Les pieds',
    f: { obj: 'Trouver l’écartement des pieds qui donne la position la plus stable.', disc: 'Pistolet 10 m', vol: '3 × 10 plombs', crit: 'Comparer les trois séries et en tirer ses conclusions' },
    s: ['10 plombs pieds joints', '10 plombs pieds écartés de la largeur des épaules', '10 plombs pieds très écartés', 'Noter ses sensations après chaque série'] },
  { id: 'poids-du-corps', th: 'Position', src: 'sx-position', n: 'Le poids du corps',
    f: { obj: 'Trouver la répartition du poids du corps qui donne le meilleur résultat.', disc: 'Pistolet 10 m', vol: '7 × 10 plombs', crit: 'Garder la répartition qui donne le meilleur résultat' },
    s: ['Poids en avant', 'Poids en arrière', 'Poids équilibré avant-arrière', 'Poids légèrement en avant', 'Poids sur le pied droit', 'Poids sur le pied gauche', 'Poids équilibré droite-gauche'] },
  { id: 'meme-position', th: 'Position', src: 'sx-position', n: 'Toujours la même position',
    f: { obj: 'Retrouver sa position à l’identique.', disc: 'Pistolet', vol: 'Toutes les deux séries', mat: 'Miroir, vidéo commentée ou travail à deux' },
    s: ['Quitter sa position et faire quelques pas', 'Reconstruire sa position dans le même ordre', 'Retrouver le même placement des pieds', 'Retrouver les mêmes sensations qu’avant'] },
  { id: 'chausser-arme', th: 'Position', src: 'sx-position', n: 'Chausser son arme',
    f: { obj: 'L’arme vient dans la main toujours de la même façon.', disc: 'Pistolet', crit: 'Prise naturelle et sans douleur, arme dans l’axe de la visée' },
    s: ['L’arme vient dans la main toujours de la même façon', 'L’arme est bien placée dans la main', 'La prise est naturelle et sans douleur', 'L’arme est dans l’axe de la visée en hauteur', 'L’arme est dans l’axe de la visée en direction'] },
  { id: 'prise-inversee', th: 'Position', src: 'sx-position', n: 'Chausser en prise inversée',
    f: { obj: 'Automatiser la prise inversée, dite de sécurité.', disc: 'Pistolet', crit: 'Le canon reste toujours dirigé vers les cibles' },
    s: ['Prendre l’arme en prise inversée', 'Le canon reste dirigé vers les cibles pendant tout le geste', 'Chausser la crosse sans changer la direction du canon'] },
  { id: 'main-faible', th: 'Position', src: 'sx-position', n: 'La main faible',
    f: { obj: 'Reconstruire entièrement sa position, en pleine conscience.', disc: 'Pistolet 10 m', vol: '10 plombs', mat: 'Avec l’autre main (gauche pour un droitier, droite pour un gaucher)' },
    s: ['Construire sa position pas à pas, consciemment', 'Chausser l’arme avec l’autre main', 'Garder le regard sur le guidon', 'Lâcher progressif'] },

  /* ---------- Placement ---------- */
  { id: 'placer-de-travers', th: 'Placement', src: 'sx-placement', n: 'Se placer de travers',
    f: { obj: 'Comprendre l’effet d’un mauvais placement face à la cible.', disc: 'Pistolet 10 m', vol: '2 × 10 plombs', crit: 'Observer l’effet sur les impacts et sur les sensations' },
    s: ['10 plombs décalé à droite de la cible', '10 plombs décalé à gauche de la cible', 'Noter l’effet sur les impacts', 'Noter l’effet sur les sensations'] },
  { id: 'tester-placements', th: 'Placement', src: 'sx-placement', n: 'Tester les placements',
    f: { obj: 'Trouver le placement le plus stable et le plus naturel.', disc: 'Pistolet', crit: 'Garder le placement qui donne la position la plus stable et la plus naturelle' },
    s: ['Pieds tournés aux 7/8', 'Pieds tournés aux 3/4', 'Face à la cible', 'De profil strict (placement académique)'] },

  /* ---------- Visée ---------- */
  { id: 'regard-guidon', th: 'Visée', src: 'regard-guidon', n: 'Le regard sur le guidon',
    f: { obj: 'Garder le guidon aligné dans le cran de mire.', disc: 'Pistolet, à sec', cible: 'Carton blanc', vol: 'Environ 10 fois', temps: 'Tenir 5 s, reposer 5 s', crit: 'L’œil ne regarde que le guidon, l’attention reste sur l’alignement',
      plus: 'Allonger la tenue', moins: 'Tenue plus courte' },
    s: ['Aligner le guidon dans le cran de mire', 'Guidon net, cible floue', 'Attention sur l’alignement pendant toute la tenue', 'Pas de « yoyo » : le regard ne passe pas au-dessus de l’arme', 'Reposer l’arme 5 s'] },
  { id: 'stabilite-carton-blanc', th: 'Visée', src: 'stabilite-carton-blanc', n: 'Stabilité et attention sur carton blanc',
    f: { obj: 'Maintenir la position et l’attention quelques secondes, guidon aligné.', disc: 'Pistolet, à sec', cible: 'Carton blanc', vol: '5 fois', temps: '10 s de tenue (une vidéo de levées d’arme peut servir de minuteur)',
      plus: 'Allonger la tenue par paliers', moins: 'Tenue plus courte' },
    s: ['Aligner le guidon et le cran de mire', 'Maintenir la position pendant toute la tenue', 'Garder l’attention sur l’alignement', 'Reposer l’arme'] },

  /* ---------- Physique ---------- */
  { id: 'tenir-remonter', th: 'Physique', src: 'sx-physique', n: 'Tenir et remonter',
    f: { obj: 'Remuscler le bras en début de saison.', disc: 'Pistolet 10 m', cible: 'Cible SQ10 : Outils d’entraînement › Vide (carton blanc)', vol: '2 × 10 plombs', moment: 'Début de séance, en reprise',
      crit: 'Remontée lente, guidon toujours centré', plus: 'La variante entre deux bandes' },
    s: ['Soigner le lâcher', 'Bien tenir après le coup', 'Sortir de la cible par le haut en remontant lentement', 'Guidon centré dans le cran pendant la remontée'] },
  { id: 'entre-deux-bandes', th: 'Physique', src: 'sx-physique', n: 'Entre deux bandes',
    f: { obj: 'Contrôler la descente et la remontée de l’arme.', disc: 'Pistolet 10 m', cible: 'Cible SQ10 : Tir de précision › Variante carton › 2 verticales, écart maximal (40) pour commencer', vol: '3 × 10 plombs', moment: 'Début de séance, en reprise',
      crit: 'Le cran reste entre les bandes à la descente comme à la remontée ; vitesse contrôlée', plus: 'Réduire l’écart entre les bandes', moins: 'Revenir à « Tenir et remonter »' },
    s: ['Monter au-dessus de la cible', 'Descendre doucement, cran entre les deux bandes', 'Ralentir au passage du visuel', 'Lâcher', 'Tenir', 'Ressortir par le haut entre les bandes'] }
];
