# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette
J'ai commencé par relever tous les éléments de la charte : polices, couleurs,
espacements, rayons de bordure et tailles de texte. J'en ai fait des variables
et des styles Figma, que j'ai attribués aux composants et aux flows déjà
réalisés. J'ai ensuite demandé à l'IA de Figma d'appliquer ces variables et ces
styles au reste de la maquette. Elle a laissé des incohérences (valeurs qui ne
correspondaient pas à la charte, styles oubliés), que j'ai corrigées à la main.
Ce que j'ai retenu : définir les variables avant de dessiner évite de tout
reprendre ensuite, et le travail de l'IA doit toujours être relu.


## Le HTML
J'ai d'abord codé les éléments communs à toutes les pages : le header et le
footer. J'ai ensuite construit chaque page en suivant la maquette et le fichier
de contenu fourni (CONTENU.md), puis j'ai demandé à une IA de vérifier mon code
par rapport à ce fichier. J'ai corrigé les erreurs trouvées :
- `lang="fr"` et des `<title>` explicites sur chaque page ;
- un `<main>` imbriqué dans un autre sur la fiche des raquettes ;
- des balises plus adaptées : `<dl>` pour les infos pratiques, `<figure>` et
  `<figcaption>` pour les photos légendées, `<ol>` pour les étapes,
  `<blockquote>` pour les citations ;
- le formulaire de contact : `<select>` pour l'objet, `type="tel"` pour le
  téléphone, labels reliés à leur champ ;
- trois cartes manquantes sur la page des sorties, et des textes à rectifier
  (accents, niveaux, apostrophes).
Ce que j'ai retenu : l'attribut `for` d'un `<label>` doit être identique à
l'`id` du champ, et on choisit une balise selon le sens du contenu, pas selon
son apparence.

## Le CSS
Pour le CSS, j'ai d'abbord exporté toute les variables de figma sur mon fichiers css et les polices. J'ai ensuite mis ma maquette sur vscode pour permettre de l'avoir sur VSCode. Puis, j'ai demander à l'IA de créer les éléments étape par étape pour que je puisse comprendre et rectifier le code. J'ai aussi demander à une autre IA de m'expliquer le code css. J'ai ensuite relus chaque partie, et rectifier si nécessaire. 

## Le défi de ma charte
Pour le défi de ma charte, j'ai choisi de faire bouger les cartes avec le CSS.
Pour les étapes, j'ai utilisé une liste ordonnée et les compteurs CSS pour
créer les numéros. Les pastilles tournent et changent de couleur au survol ou
au focus clavier. J'ai aussi désactivé leur transition si la personne préfère
réduire les animations. Ce que j'ai retenu : les compteurs CSS permettent de
numéroter une liste sans écrire les chiffres dans le HTML.

## L’accessibilité
J'ai gardé des balises adaptées au sens du contenu et des labels reliés aux
champs du formulaire. Pour la lightbox, j'ai prévu les commandes au clavier
(Échap, flèches et Tab), les attributs ARIA et le retour du focus sur la photo
ouverte. J'ai aussi vérifié le focus visible et la prise en compte de la
préférence de réduction des animations. Ce que j'ai retenu : une interaction
doit rester compréhensible et utilisable sans souris.

## Le poids des pages
J'ai regardé le poids des médias : les photos JPG vont d'environ 90 Ko à plus
d'un Mo, et la vidéo du club dépasse 15 Mo. Elle utilise `preload="metadata"`
pour éviter de charger toute la vidéo avant sa lecture. Je n'ai pas encore
compressé les médias ni créé plusieurs tailles d'image. J'ai retenu que le
poids des photos et des vidéos peut ralentir le site, surtout sur téléphone.

## Le JavaScript
J'avais d'abord essayé de faire la lightbox en CSS, mais cela ne suffisait pas
pour naviguer entre les photos et gérer correctement le clavier. J'ai donc
créé un script partagé par les deux fiches de sortie : il ouvre et ferme la
photo, affiche sa légende, permet de passer à la suivante ou à la précédente,
et rend le focus à la photo d'origine en fermant. Ce que j'ai retenu : il faut
tester les interactions au clavier, pas seulement à la souris.

## L’IA
Je me suis servie de l'IA pour relire les pages, compléter le CSS et m'expliquer
le code. Ses propositions n'étaient pas toujours exactement conformes à la
maquette ou aux consignes, alors je les ai comparées au projet et vérifiées
dans le navigateur avant de les garder. J'ai retenu que l'IA aide à avancer et à comprendre, mais que je dois tester et valider ce qu'elle produit.
