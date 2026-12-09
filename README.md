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

J'ai testé la version finale de mon site en ligne (https://lancelinperez.github.io/page_cv/) le 09/12/2026 avec les trois outils demandés.

### W3C

- **HTML : 0 erreur, 0 avertissement.** Au début j'avais 3 avertissements à cause de commentaires HTML qui contenaient `--`. Je les ai simplifiés.
- **CSS : valide, 0 erreur.** Le validateur affiche encore 13 avertissements, mais ce ne sont pas des erreurs. La plupart viennent des variables CSS, qu'il ne sait pas vérifier. J'ai quand même supprimé quelques préfixes `-webkit-` devenus inutiles.

### Outiref

- **Un seul H1** et des titres bien rangés : H1 → H2 (une par partie du CV) → H3, sans sauter de niveau.
- Mon H1 était trop long. Je l'ai remplacé par mon nom et ma formation : « Lancelin PEREZ · Étudiant BTS SIO SISR ».
- Il m'a aussi conseillé une description plus longue : je l'ai passée à 235 caractères (Outiref met maintenant « Bravo »).
### PageSpeed (mobile)

| Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---|---|---|
| 100 | 100 | 100 | 100 |

J'ai aussi testé en mode ordinateur : 100 partout également.

Je pense avoir ces scores parce que mon site n'a aucune photo (tout le décor est dessiné en SVG), aucune police à télécharger, aucune bibliothèque, et un seul script chargé avec `defer`. PageSpeed m'avait signalé une animation « non composée » (le crabe qui se déplace) : je l'ai corrigée en utilisant `transform` à la place de `left`.

### Ce que j'ai amélioré entre la V1 et la version finale

**De la V1 à la V2 (mini-jeu, novembre 2026)**

- J'ai enlevé mes données personnelles (e-mail, téléphone, adresse) : on me contacte seulement par GitHub.
- J'ai supprimé une image qui n'existait pas (`img/bain.jpg`) et qui faisait une erreur 404.
- J'ai corrigé une erreur W3C : j'avais mis un `<h3>` dans une balise `<address>`.
- J'ai remis mes titres dans le bon ordre (j'avais des faux H4/H5 et un `<h6>` dans le pied de page).
- J'ai corrigé un problème de contraste : mon texte était vert clair sur fond crème, on le lisait mal.
- J'ai ajouté un menu (`<nav>`) et un lien pour aller directement au contenu.
- J'ai refait mon CSS en commençant par le mobile, avec des textes d'au moins 16 px.

**De la V2 à la version finale (la plage)**

- J'ai remplacé le mini-jeu par une plage vue de dessus : on clique sur les objets (parasol, palmier, ballon…) pour ouvrir chaque partie du CV. Il y a aussi un bouton « Voir tout le CV » pour lire tout d'un coup.
- Les fenêtres s'utilisent aussi au clavier (Tab, Échap) et j'ai placé les objets pour que l'ordre à l'écran soit le même que l'ordre de la touche Tab.
- J'ai raccourci ma présentation à 2 lignes et gardé 3 expériences, parce que le sujet en demande 3 à 4 maximum.
- J'ai ajouté un numéro de version sur mon CSS et mon JS pour que les navigateurs ne gardent pas l'ancienne version en mémoire.
- J'ai relancé W3C, Outiref et PageSpeed après la mise en ligne et corrigé ce qu'ils signalaient (voir plus haut).