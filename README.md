# Portfolio BTS SIO option SLAM | Jean-Paul SU XU

Je prépare mon BTS au Campus Charles de Foucauld. Ce site rassemble mes projets de cours, mon stage chez Digital NEXT et les documents que je présente à l’oral de l’épreuve E5.

## Consulter le site

Ouvrir [l’accueil](index.html) dans un navigateur. Pour tester les flux RSS en local, lancer `python -m http.server 3000` à la racine du dépôt puis ouvrir [localhost](http://localhost:3000/).

## Pages

- [Accueil](index.html) présente mon profil, mes compétences et mes coordonnées. Le menu ouvre des pages HTML distinctes.
- [Formation et E5](formation.html) retrace mon parcours et explique comment je prépare mon oral.
- [Expériences](experience.html) rassemble mon stage chez Digital NEXT, ma journée à AsyncConf, le [Claude Workshop à Paris](experience.html#claude-workshop) et ma recherche de stage.
- [Projets](projet.html) donne accès à neuf fiches dans `projets/`. Mes deux rendus Blender se trouvent directement en bas de page.
- [Veille technologique](veille_technologique.html) aborde la question « Quelles CVE faut-il corriger en priorité et comment l’IA aide-t-elle à les découvrir ? ».
- [Mentions légales](mention%20legal.html) regroupe les informations sur l’édition du site, son hébergement et les données personnelles.

Toutes les pages utilisent [style.css](style.css). Les visuels du stage proviennent de mon rapport. Les images se trouvent dans `image/`.

## Fiches des projets

En formation, j’ai travaillé sur la [gestion du personnel en Java](projets/personnel.html), [AltnGo](projets/altngo.html), de la maquette à l’application Laravel, et [Bestiaire](projets/bestiaire.html). La fiche Java décrit le dépôt `personnel`. Le tableau E5 fourni porte l’intitulé « gestion de parking » pour la ligne Java.

Mon stage chez Digital NEXT couvre trois sujets, chacun présenté en deux parties.

- [Conception des sites](projets/sites-vitrines.html) et [déploiement sur Hostinger](projets/hostinger.html).
- [Tri des appels d’offres avec n8n](projets/n8n.html) et [résumés avec Gemini](projets/gemini.html). Ces deux fiches détaillent la même ligne du tableau E5.
- [Historique Spotify avec TursoDB](projets/tursodb.html) et [tableau de bord JSM Label](projets/jsm-label.html).

## Comment fonctionne le site

Les pages utilisent du HTML, du CSS et du JavaScript natif. Aucun paquet à installer et aucune compilation à faire. La police Plus Jakarta Sans est chargée depuis le dossier `fonts/`. Les règles `@media` de `style.css` adaptent les colonnes et le menu à la largeur de l’écran.

- Dans `navigation.js`, un clic sur le bouton du menu ajoute ou retire la classe `menu-open`. Le CSS affiche le menu quand cette classe est présente. La fonction `suivreLecture` calcule la part de page parcourue et affiche la flèche de retour en haut.
- Dans `veille.js`, la fonction `filtrerAnalyses` se déclenche quand le champ de recherche change. Elle compare la saisie au texte de chaque en-tête en minuscules. Elle masque les fiches qui ne correspondent pas avec `hidden`. Essayer « 109619 », puis « Java », puis effacer la saisie.
- Pour ajouter une analyse, dupliquer un bloc `<article class="analyse">` dans `veille_technologique.html`, puis mettre à jour le nom, les liens CVE, la date, le score, le paragraphe et les sources. La recherche inclut automatiquement cette fiche.

Sur les pages intérieures, le fond doré de `.page-title` s’adapte à la longueur du titre. Un trait sous chaque en-tête de section sépare le titre du contenu. Sur l’accueil, le nom reste en clair à côté du portrait.

## L’arbre au défilement

La couleur du fond reste la même sur toutes les pages. Le tronc longe la marge gauche. La variable CSS `--axe` aligne le trait vertical, le bourgeon et les trois anneaux. Sur l’accueil, les deux rameaux de `image/feuillage.svg` se dessinent autour du portrait.

Dans `arbre.js`, chaque motif est un dessin SVG. Le centre de l’emblème et celui de l’anneau sont au même endroit. Le premier trait part du bord droit du cercle, à mi-hauteur. Le CSS recalcule ce point quand le diamètre de l’anneau change sur mobile. Un masque CSS en dégradé les rend de plus en plus transparents. Le second masque atténue les traits près des paragraphes. Le motif reste attaché à sa rubrique. Il suit donc le défilement normal de la page. L’accueil court montre la cime. Les pages qui ont deux ou trois rubriques prolongent l’arbre vers le bas.

1. Les branches encadrent [Limbus Company](https://steamcdn-a.akamaihd.net/steam/apps/1973530/logo.png).
2. Les volutes du tronc entourent [Library of Ruina](https://steamcdn-a.akamaihd.net/steam/apps/1256670/library_600x900.jpg).
3. Les racines géométriques rejoignent [Lobotomy Corporation](https://steamcdn-a.akamaihd.net/steam/apps/568220/logo.png).

Les emblèmes viennent des visuels Steam de Project Moon et restent la propriété de leurs titulaires. Les fichiers sont dans `image/`. Les anneaux et le dessin de l’arbre s’inspirent du clip *City Boy* de Mili.

Les anneaux et les branches principales sont visibles dès l’ouverture. Seuls les détails s’animent. Pour dessiner les jeunes pousses, la fonction `tracerArbre` mesure la distance parcourue en pixels. Elle divise cette distance par 460 et limite le résultat entre 0 et 1. Par exemple, après 230 pixels, la moitié du trait est visible. Pour ralentir le dessin, il suffit d’augmenter 460. La hauteur totale de la page sert uniquement à la barre de lecture dans `navigation.js`.

Les traits animés (classes `.pousse` et `.fin`) ont une longueur normalisée à 1 avec `pathLength`. La propriété CSS `stroke-dashoffset` passe de 1 à 0 pour dévoiler le trait. Si le visiteur a choisi de réduire les animations, tous les motifs s’affichent directement. Le menu et la lecture du contenu restent accessibles sans JavaScript.

## Publication sur GitHub Pages

Les adresses des feuilles de style et des scripts se terminent par `?v=7`. Ce numéro permet au navigateur de distinguer les fichiers de cette version des anciens fichiers en cache. Les noms des fichiers sur le disque restent inchangés. Pour la prochaine mise à jour des styles, remplacer cette valeur dans les pages HTML par un numéro supérieur. Les liens des fiches de projet commencent par `../` car elles se trouvent dans un sous-dossier.

Avant d’insérer les dessins, `arbre.js` vérifie la présence de `--diametre-arbre`. Si le navigateur reçoit une feuille de style incompatible, le texte reste en place.

## Veille et mises à jour

L’introduction précède les flux RSS, puis viennent le graphique et les trois analyses filtrables. Le lien [Lire mes trois analyses](veille_technologique.html#cve) mène directement au filtre.

La page de veille charge les alertes et les avis du CERT-FR, The Hacker News et une recherche filtrée de Google Actualités. Le script essaie chaque flux en XML, puis passe par rss2json si nécessaire. Une sélection datée du 13 décembre 2026 prend le relais quand une source est inaccessible.

Le graphique `image/boom-cve-2026.png` reprend les nombres quotidiens de CVE publiées, regroupés par mois complet de janvier à novembre 2026. Les chiffres de janvier et de novembre ont été vérifiés le 15 décembre 2026 dans les [données de CVE Tracker](https://cve.0xosprey.com/data.json).

Les analyses de PHP2Shell, Java4Shell et NemesIIS sont rédigées à la main. Leurs chiffres restent datés même quand les flux RSS se mettent à jour.

## Documents

- [Mon CV](fichier%20a%20telecharger/CV%20de%20Jean-Paul%20SuXu.pdf)
- [Tableau de synthèse E5](fichier%20a%20telecharger/Tableau%20de%20synth%C3%A8se%20E5.pdf)
- [Rapport de stage chez Digital NEXT](fichier%20a%20telecharger/Rapport_stage_SU_XU_Jean-Paul_SLAM.pdf)
- [Compte rendu AsyncConf](fichier%20a%20telecharger/Compte%20rendu%20AsyncConf%20-%20Portfolio%20BTS%20SIO%20SLAM.pdf)
- [Compte rendu du Claude Workshop à Paris](fichier%20a%20telecharger/Claude-Workshop-Paris.pdf)
