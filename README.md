# page_cv — CV interactif de Lancelin PEREZ

CV web statique publié avec GitHub Pages, sous la forme d'une **plage tropicale vue de dessus**. Chaque objet de la plage est cliquable et ouvre une partie du CV dans une fenêtre :

| Objet | Section |
|---|---|
| Parasol | À propos de moi |
| Palmier | Expériences professionnelles |
| Ballon de plage | Compétences techniques |
| Crème solaire | Formations et diplômes |
| Serviette | Langues |
| Glacière | Centres d'intérêt |
| Coquillage | Coordonnées et réseaux |
| Lunettes de soleil | Qualités personnelles |

Le bouton « Voir tout le CV » affiche toutes les sections d'un coup (pratique pour un recruteur pressé ou pour imprimer).

- **Site :** https://lancelinperez.github.io/page_cv/
- **Dépôt :** https://github.com/lancelinperez/page_cv

## Structure

```
index.html      la plage + le contenu du CV (à modifier ici)
css/style.css   styles commentés par parties (mobile d'abord, polices système)
js/app.js       fenêtres modales, progression, clavier (chargé avec defer)
img/            favicon SVG
cv.md           contenu du CV rédigé en Markdown
```

## Personnaliser le CV

Tout le texte est dans `index.html`, dans les balises `<section class="panel">` repérées par un commentaire `✏️`. L'`id` de chaque section correspond au lien de l'objet sur la plage (ex. le coquillage pointe vers `#contact`). Les illustrations sont en SVG directement dans la page : aucune image à charger.

## Publication (GitHub Pages)

1. Envoyer les fichiers à la racine du dépôt `page_cv` (branche `main`).
2. Settings → Pages → Source : *Deploy from a branch*, branche `main`, dossier `/ (root)`.
3. Attendre 1 à 2 minutes, puis tester l'URL sur smartphone.

## Choix techniques

- **Confidentialité :** aucun téléphone, adresse postale ni e-mail personnel. Le seul contact est le profil GitHub.
- **SEO :** un seul `<h1>`, `<title>` et `<meta name="description">` descriptifs, balises `header`, `nav`, `main`, `section`, `article`, `footer`, ancres lisibles (`#experiences`, `#contact`…), données structurées schema.org. Tout le contenu du CV est dans le HTML, même s'il s'affiche dans des fenêtres.
- **Titres :** H1 → H2 (une par section) → H3, sans saut de niveau.
- **Fenêtres accessibles :** `role="dialog"` et `aria-modal`, focus placé sur le titre puis rendu à l'objet à la fermeture, fermeture par Échap, la croix ou un clic sur le fond, Tab qui reste dans la fenêtre, flèches ← → pour passer d'un objet à l'autre.
- **Sans JavaScript :** les objets restent des liens et le CV s'affiche sous la plage.
- **Responsive :** deux dispositions de la plage (écran en largeur / en hauteur), tailles calculées sur l'écran, aucun défilement horizontal.
- **Accessibilité :** lien d'évitement, focus visible, texte ≥ 16 px, contrastes élevés, liens explicites, illustrations décoratives masquées (`aria-hidden`), curseur personnalisé désactivé sur écran tactile, respect de `prefers-reduced-motion`.
- **Performances :** aucune bibliothèque, aucune police web, aucune image bitmap ; animations limitées à `transform` et `opacity`.
- **Impression :** imprime le CV complet sans la plage.

## Auto-évaluation

Tests réalisés le 09/12/2026 sur https://lancelinperez.github.io/page_cv/ (site en ligne, version finale).

| Outil | Résultat |
|---|---|
| W3C Validator (HTML) | **0 erreur, 0 avertissement** (3 avertissements corrigés : `--` dans des commentaires HTML) |
| W3C Validator (CSS, CSS3 + SVG) | **Valide, 0 erreur** · 13 avertissements non bloquants : 12 « variables CSS non vérifiées statiquement » (normal avec les variables) et 1 sur `system-ui` (police système standard, signalée à tort) · 3 avertissements corrigés : préfixes `-webkit-` supprimés |
| Outiref (titres) | **H1 unique**, hiérarchie **H1 → H2 → H3 sans saut** (8 sections en H2, détails en H3) · Title « bonne longueur » (578 px, non coupé par Google) · H1 raccourci à 6 mots descriptifs suite au conseil d'Outiref (5 à 7 mots) · Meta description allongée à 235 caractères (Outiref : « bonne taille, bravo ») · Seule remarque restante : le tiret bas de l'URL page_cv, nom imposé par le sujet |
| PageSpeed mobile — Performance | **100 / 100** |
| PageSpeed mobile — Accessibilité | **100 / 100** |
| PageSpeed mobile — Bonnes pratiques | **100 / 100** |
| PageSpeed mobile — SEO | **100 / 100** |
| PageSpeed ordinateur | **100 / 100** dans les 4 catégories |

Mesures PageSpeed mobile (Moto G Power émulé, 4G lente, Lighthouse 13.7) : FCP 0,9 s · LCP 0,9 s · TBT 0 ms · CLS 0 · Speed Index 1,0 s. Ordinateur : FCP 0,2 s · LCP 0,3 s · TBT 0 ms · CLS 0 · Speed Index 0,5 s. Aucun diagnostic restant (24 audits de performance réussis).

**Analyse :** les scores maximaux viennent de l'absence d'image bitmap (décor en SVG et filtres générés par le navigateur), d'aucune police web ni bibliothèque, d'un seul script en `defer`, et d'animations limitées à `transform`/`opacity` (CLS 0). Le seul diagnostic PageSpeed restant (« animation non composée » sur le crabe, sans effet sur le score) a été corrigé. Par rapport à la V2 (Speed Index 2,2 s), le Speed Index mobile passe à 1,0 s car il n'y a plus d'animation d'apparition du contenu.

### Améliorations entre la V1 et la version finale

**V1 → V2 (mini-jeu « Opération Dossier Secret », publiée le 18/11/2026)**

- Suppression des données personnelles (e-mail, téléphone, adresse) : contact par GitHub uniquement.
- Suppression d'une image manquante (`img/bain.jpg`) qui provoquait une erreur 404.
- Correction d'une erreur W3C : un titre `<h3>` était placé dans `<address>`.
- Correction de la hiérarchie des titres : faux titres H4/H5 remplacés par des paragraphes, `<h6>` du pied de page retiré.
- Correction d'un défaut de contraste : le texte du CV était vert clair sur fond crème.
- Ajout d'une navigation (`<nav>`) et d'un lien d'évitement.
- CSS réécrit « mobile d'abord », sans code mort, avec des tailles de texte ≥ 16 px.
- Design terminal néon et mini-jeu en 5 épreuves ; suppression de la propriété CSS non standard `font-smooth` signalée par le W3C.
- Résultats V2 : W3C HTML 0 erreur, PageSpeed mobile 100/100 dans les 4 catégories.

**V2 → version finale (plage interactive)**

- Abandon du mini-jeu : le CV s'explore librement et reste lisible en un clic (« Voir tout le CV »), plus rapide à parcourir pour un recruteur.
- Nouveau concept : plage tropicale vue de dessus (forêt, sable, écume, mer), 8 objets illustrés en SVG, chacun lié à une section du CV.
- Textures naturelles générées par des filtres SVG (aucune image à télécharger).
- Ajout des sections Centres d'intérêt et Qualités ; Langues dans une fenêtre dédiée (la serviette).
- Fenêtres accessibles (`role="dialog"`, Échap, focus gardé puis rendu à l'objet).
- Validation W3C : suppression des `--` dans les commentaires HTML et des préfixes CSS `-webkit-` inutiles.
- Numéro de version sur le CSS et le JS pour éviter l'affichage de l'ancienne version en cache.
- Après publication (conseils Outiref et PageSpeed) : H1 plus descriptif (« Bienvenue sur mon CV ! » devient un titre visuel), meta description allongée, présentation raccourcie à 2 lignes, objets replacés pour que l'ordre visuel suive l'ordre de navigation au clavier (Tab), animation du crabe passée en `transform`.
- Contenu recentré selon la consigne « 3 à 4 expériences/projets maximum » : 3 expériences conservées (alternance, Renault, mairie), retrait de Badges à gogo et des projets.
