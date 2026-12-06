# Vérification : accueil, version éditoriale (6 décembre 2026)

## Constats sur les sources
- **Fiches vidéo du site actuel en boucle de redirection** : 12 des 13 fiches (ex. `/video/le-combat/` ↔ `/video/film-le-combat-david-betka/`). Lecture via `/en/video/<ancien-slug>/`. Les URL à conserver restent à arrêter (`docs/redirects.csv` à créer avec les fiches).
- **Chaîne YouTube** : 15 vidéos (6 films, 2 extraits David & Gino, 7 interviews), toutes recoupées avec la capture fournie. Description de la chaîne : « mon association « à travers les frontières » ».
- **Durées du site actuel fausses** (ex. 2:30 pour un extrait de 4 min 05) : les durées de la chaîne sont utilisées.
- **Transcriptions** : des sous-titres automatiques existent pour 13 vidéos, mais YouTube ne les livre pas à un client serveur. Le contenu des interviews n'est donc pas rapporté : seuls lieux, mois et chaîne (titres) sont utilisés.
- **Recherches externes** : aucune source indépendante sur David Betka, David & Gino, Humour pour Tous ou À Travers les Frontières. Aucun fait externe ajouté.

## Lecteurs
- 14 vidéos sur 15 s'affichent dans l'intégration (test dans le navigateur, origine locale).
- **L'extrait du Zénith de Paris (9RMGvIt-q6k) refuse l'intégration** (« Cette vidéo n'est pas disponible », propriétaire). Il est proposé en lien externe vers YouTube. Pour l'intégrer, activer « Autoriser l'intégration » dans YouTube Studio.
- Non constaté : lecture complète (image et son) d'une vidéo.

## Dates : mise en ligne ≠ réalisation
| Sujet | Valeurs rencontrées | Choix |
| --- | --- | --- |
| Trés'Or Bleu | fiche : 2022 ; YouTube : juin 2022 ; frise du site : 2024 ; WordPress : juillet 2024 | « réalisé en 2022 » (fiche + YouTube concordent) |
| Le Combat | fiche : 2021 ; YouTube : 23 janv. 2022 | « en ligne depuis janvier 2022 » ; le texte ne date pas la réalisation |
| Les Enfants de la rue | texte : 2023 ; taxonomie : 2024 ; mise en ligne illisible | aucune année |
| Baba | fiche : « En 2024, il tourne » ; YouTube : nov. 2024 | « en ligne depuis novembre 2024 » |
| Extrait Gymnase | titre YouTube : mai 2014 ; fiche : 2024 | « mai 2014 » attribué au titre de la vidéo |
| Extrait Zénith | titre : avril 2017 ; affiche : 29 avril 2017 ; fiche : 2021 | avril 2017 |
| Interviews | titres : mai 2022 à mai 2025 ; mise en ligne : mai-juin 2025 | dates des titres, attribuées comme telles |
| Archives 2023 | années portées par les intitulés du site, pas par les affiches | « années indiquées sur le site actuel » |

## Contrôles réalisés
- 45 références locales résolues, aucune ancre cassée, aucune image cassée, aucune erreur console.
- Aucun débordement horizontal à 360, 390, 768 et 1024 px ; cibles tactiles ≥ 44 px.
- Rendu contrôlé au navigateur (1280 px) sur les 9 sections, y compris galerie sur fond ivoire.
- Aucun tiret cadratin dans les textes éditoriaux ; libellés en minuscules (pas de capitales espacées).

## Points ouverts
1. Page HelloAsso d'À Travers les Frontières : lien repris du profil YouTube, page non ouverte (contrôle anti-robot).
2. Miniature du Combat en 480 px : plus douce que les autres, faute de version plus grande.
3. Faits biographiques (BTP, Mauritanie, figures paternelles) : déclarés par le site, non corroborés. Validation de David Betka souhaitée.
4. Lien Facebook du site actuel à confirmer. Autorisation d'intégration du Zénith à activer.

## Pages Contact et Collaborer (6 décembre 2026)
- Bouton d'en-tête : « Collaborer » → `collaborer/` ; sur la page Collaborer il devient « Nous écrire » → `contact/`. Le menu garde « Contact ».
- `contact/` : question générale, presse, autre ; coordonnées déjà publiées (sources.json). `collaborer/` : 4 pistes issues du contenu du site (films, extraits de spectacle, deux associations, interviews) ; aucun tarif ni délai.
- Formulaires (`assets/js/forms.js`) : validation + champ piège. **Aucun endpoint serveur** : repli `mailto:` avec sujet « [Contact] … » ou « [Collaboration] … » ; aucun message de succès sans réponse 2xx. Branchement restant : renseigner `data-endpoint` sur chaque `<form>` une fois le service choisi.
- Contrôlé en local : erreurs de champs vides et email invalide, focus sur le premier champ en erreur, pas de débordement à 390 px, bouton 44 px. Non contrôlé : envoi réel, ouverture du mailto dans une messagerie.
- Points ouverts : formats de collaboration à confirmer par David ; service d'envoi à choisir ; `docs/redirects.csv` limité à ces deux pages.

### Pistes de collaboration — version provisoire (à valider par David)
Réponse du client : « proposer provisoirement selon le contenu ». Cinq pistes, toutes rattachées à un contenu publié : projection (films), programmation (extraits Gymnase/Zénith), transmission/atelier/rencontre (associations Humour pour Tous et À Travers les Frontières), écriture/réalisation (titres réalisateur et scénariste, six films), interview (sept interviews). Les formulations « atelier, rencontre, intervention » et « projet d'écriture, de réalisation ou de production » sont des **propositions** non documentées par une source : à confirmer ou retirer avec David. Service d'envoi : toujours repli mailto ; à choisir (ex. Formspree ou Brevo) puis renseigner `data-endpoint`.

## Lot 1 — Parcours et Événements (6 décembre 2026)
Architecture : `/parcours/`, `/evenements/` ; menu relié ; fil d'Ariane + JSON-LD BreadcrumbList ; lecteur modal pour les films. Les liens « Vidéos » pointent encore vers l'ancre `/#projets` du site de l'accueil jusqu'au lot 2 (catalogue + fiches).
Sources ajoutées : lecture des affiches (jour, mois, lieux, distribution de Colocation, mention « réalisé par Usman Manel Diop / scénarisé par David Betka » sur l'affiche de Notre Belle Planète, mention « mise en scène et texte : David et Gino » du Démonte Tour) ; légendes d'années du site actuel pour 2023 et 2025.
Points non tranchés :
- Tournée Baba (20–30 octobre) : le site actuel la date de 2023 alors que Baba est en ligne depuis novembre 2024 ; l'affiche n'a pas d'année → classée « Année non indiquée ».
- Colocation : 20 mai = samedi en 2023 (cohérent avec le site) ; l'année n'est pas écrite sur l'affiche.
- Skiz de ouf : « 2025 » vient de la légende du site actuel ; pas de date ni lieu sur l'affiche.
- Projection Notre Belle Planète à Chevilly-Larue (5 avril, 17 h) : toujours écartée, année absente.
- Les Enfants de la rue : date de mise en ligne YouTube non lisible, donc absente de la frise.
Non contrôlé : ouverture réelle des lecteurs YouTube sur ces pages, rendu 390 px de Parcours et Événements.

## Lot 2 — Vidéos et 15 fiches (6 décembre 2026)
Pages : `/videos/` (filtres Tout / Films / Spectacles / Télé et radio, `?type=` conservé dans l'URL, sans JavaScript tout reste affiché) et `/video/<slug>/` ×15. Fil d'Ariane, JSON-LD BreadcrumbList + VideoObject (uploadDate seulement quand la date est lisible). Menu et pied de page reliés à `/videos/`. `sitemap.xml` (21 URL) et `robots.txt` créés ; ils pointent vers davidbetka.com : à valider au moment de la mise en ligne.
Slugs : 13 conservés de l'ancien site, 2 nouveaux (`notre-belle-planete`, `interview-radio-tv-jupiter-diego-suarez`). Liste dans `docs/redirects.csv`.
Contenu : synopsis et crédits uniquement issus des fiches du site actuel, des descriptions YouTube et des affiches. Les champs « Director / Producteur » des anciennes fiches de passages télé (noms de chaînes ou d'un lieu) ne sont pas repris comme crédits. Aucun résumé du contenu des interviews (transcriptions inaccessibles).
Points non tranchés :
- Rapprochement fiche ancienne ↔ vidéo des passages télé fait par la durée et le titre ; « ITV – Dmedia » rattaché à Sen tv : correspondance probable.
- Gymnase : « mai 2014 » (titre YouTube) contre une image datée 2021 sur l'ancienne fiche ; date non établie, affichée comme telle.
- Les Enfants de la rue : date YouTube illisible ; « 2023 » vient du site actuel.
- Le Combat et Les Enfants de la rue : miniatures YouTube de 480 px seulement (plus douces que les autres).
- Dates « Published » des anciennes fiches (2023–2025) non reprises : ce sont des dates d'article WordPress, pas des dates de réalisation.
Non contrôlé : lecture réelle (image et son) des vidéos, rendu 390 px des nouvelles pages, accessibilité au lecteur d'écran.

## Invitation email (popup) — 6 décembre 2026
`assets/js/popup.js` : <dialog> natif affiché 20 s après l'arrivée, avec photo de scène (hero-scene-900), champ email, consentement et champ piège. Affiché une seule fois par navigateur tous les 30 jours (localStorage `db-popup-v1`, posé à l'affichage), jamais sur les pages à formulaire (Contact, Collaborer), reporté si un lecteur vidéo est ouvert. Echap, bouton Fermer et « Plus tard » ferment ; le focus revient à l'élément précédent.
Branchement : aucun service d'envoi ni liste d'adresses n'existe. Sans `data-endpoint` sur la balise `<script src="…/popup.js">`, la demande d'inscription s'ouvre dans la messagerie (mailto vers contact@davidbetka.com) et la fenêtre le dit ; aucun succès affiché sans réponse 2xx.
À décider avec David : veut-il vraiment envoyer des emails (liste d'information) ? Outil d'envoi (ex. Brevo), mention de désinscription et politique de confidentialité à publier avant tout envoi. Texte du popup provisoire.
Contrôlé : affichage après 20 s, image chargée, erreurs de champs, fermeture, pas de débordement. Non contrôlé : rendu 390 px, réapparition après 30 jours.
