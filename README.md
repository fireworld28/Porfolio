# Portfolio BTS SIO option SLAM | Jean-Paul SU XU

Je prépare mon BTS au Campus Charles de Foucauld. Ce site rassemble mes projets de cours, mon stage chez Digital NEXT et les documents que je présente à l’oral de l’épreuve E5.

## Consulter le site

Ouvrir [l’accueil](index.html) dans un navigateur. Pour tester les flux RSS en local, lancer `python -m http.server 3000` à la racine du dépôt puis ouvrir [localhost](http://localhost:3000/).

## Pages

- [Profil](index.html) présente mes outils, mes coordonnées et quelques exemples de réalisations.
- [Formation et E5](formation.html) retrace mon parcours et explique comment je prépare mon oral.
- [Expériences](experience.html) rassemble mon stage chez Digital NEXT, ma journée à AsyncConf, le prochain événement Claude et ma recherche de stage.
- [Projets](projet.html) donne accès à neuf fiches dans `projets/`. Mes deux rendus Blender se trouvent directement en bas de page.
- [Veille technologique](veille_technologique.html) aborde la question « Comment l'IA accélère-t-elle la découverte et l'exploitation des failles RCE critiques au cœur des moteurs d'exécution web ? ».
- [Mentions légales](mention%20legal.html) regroupe les informations sur l’édition du site, son hébergement et les données personnelles.

Toutes les pages utilisent [style.css](style.css). Les visuels du stage proviennent de mon rapport. Les images se trouvent dans `image/`.

## Fiches des projets

En formation, j’ai travaillé sur la [gestion du personnel en Java](projets/personnel.html), [AltnGo](projets/altngo.html), de la maquette à l’application Laravel, et [Bestiaire](projets/bestiaire.html). La fiche Java décrit le dépôt `personnel`. Le tableau E5 fourni porte l’intitulé « gestion de parking » pour la ligne Java.

Mon stage chez Digital NEXT couvre trois sujets, chacun présenté en deux parties.

- [Conception des sites](projets/sites-vitrines.html) et [déploiement sur Hostinger](projets/hostinger.html).
- [Tri des appels d’offres avec n8n](projets/n8n.html) et [résumés avec Gemini](projets/gemini.html). Ces deux fiches détaillent la même ligne du tableau E5.
- [Historique Spotify avec TursoDB](projets/tursodb.html) et [tableau de bord JSM Label](projets/jsm-label.html).

## Veille et mises à jour

La page de veille charge les alertes et les avis du CERT-FR, The Hacker News et une recherche filtrée de Google Actualités. Le script essaie chaque flux en XML, puis passe par rss2json si nécessaire. Une sélection datée du 13 décembre 2026 prend le relais quand une source est inaccessible.

Le graphique `image/boom-cve-2026.png` reprend les nombres quotidiens de CVE publiées, regroupés par mois complet de janvier à novembre 2026. Les [données de CVE Tracker](https://cve.0xosprey.com/data.json) ont été consultées le 13 décembre 2026.

Pour compléter le site, chercher `TODO` dans les fiches de formation et dans `experience.html`. Les trois paragraphes d’avis personnel sont repérés par `[À compléter` dans la page de veille.

## Documents

- [Mon CV](fichier%20a%20telecharger/CV%20de%20Jean-Paul%20SuXu.pdf)
- [Tableau de synthèse E5](fichier%20a%20telecharger/Tableau%20de%20synth%C3%A8se%20E5.pdf)
- [Rapport de stage chez Digital NEXT](fichier%20a%20telecharger/Rapport_stage_SU_XU_Jean-Paul_SLAM.pdf)
- [Compte rendu AsyncConf](fichier%20a%20telecharger/Compte%20rendu%20AsyncConf%20-%20Portfolio%20BTS%20SIO%20SLAM.pdf)
