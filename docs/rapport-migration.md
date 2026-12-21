# Reconstruction statique de desaeger.be : rapport

Rapport du 21 décembre 2026. Le travail se trouve dans le dépôt `wds-art77/desaeger`, branche
`claude/wonderful-cerf-m4eto2`. La liste complète des adresses et des redirections est dans
[`docs/adresses.md`](adresses.md). Le mode d'emploi technique est dans le [`README.md`](../README.md).

## 1. En bref

- Le site est reconstruit en pages HTML statiques complètes : 990 adresses (330 par langue) et une page 404.
  Les 324 adresses du plan du site actuel répondent à l'identique, en français.
- Les 304 fiches de Base44 et leurs 592 traductions sont enregistrées comme fichiers dans le dépôt, avec
  leur texte inchangé. Il n'y a ni base de données ni appel à Base44.
- Le néerlandais et l'anglais ont leurs propres adresses sous `/nl` et `/en`.
- Les formulaires de contact et de rendez-vous ne sont pas remplacés : ils s'affichent avec leurs champs
  désactivés et les coordonnées des deux bureaux. Les options sont à la section 8 et attendent votre choix.
- Les deux formulations écartées ne figurent nulle part. Les textes de remplacement sont à fournir.
- Rien n'a été modifié sur Base44 ni sur le domaine desaeger.be. L'envoi du travail sur le dépôt a toutefois
  déclenché un déploiement automatique sur Vercel, fermé aux moteurs de recherche (section 10).
- Une revue indépendante en quatre axes a relevé 32 remarques, dont 29 confirmées par une contre-vérification.
  Les corrections sont faites et vérifiées à nouveau (section 12). Ce qui relève de votre décision figure dans
  les questions ouvertes (section 14).

## 2. Pourquoi Astro

- Astro produit des fichiers HTML complets et n'ajoute aucun JavaScript sans demande explicite d'une page.
  Il reste deux petits scripts intégrés : l'un ouvre le menu sur téléphone, l'autre fait la recherche, les
  deux filtres et la pagination de l'index des fiches. Sans JavaScript, le menu s'affiche ouvert en haut de la
  page et toutes les fiches restent listées.
- Les fiches sont des fichiers Markdown dont l'en-tête porte les champs de l'enregistrement. Astro vérifie
  chaque champ à la construction : une fiche incomplète arrête la construction au lieu de produire une page
  fausse.
- Un seul fichier de routes décide de toutes les adresses, ce qui permet de garder exactement celles du site
  actuel, y compris `/Ressources` avec une majuscule.
- Les classes Tailwind 3 du site actuel sont reprises telles quelles et compilées en une feuille de style.
- La construction des 991 pages prend environ 4 secondes.

Eleventy ou Hugo auraient aussi convenu. Astro a été retenu pour la vérification des champs des fiches et le
traitement des images (réduction à la taille d'affichage lors de la construction).

## 3. Adresses construites

| Langue | Pages | Thèmes de dossiers | Fiches publiées | Fiches retirées | Total |
| --- | --- | --- | --- | --- | --- |
| Français, adresses actuelles | 12 | 16 | 296 | 6 | 330 |
| Néerlandais, sous `/nl` | 12 | 16 | 296 | 6 | 330 |
| Anglais, sous `/en` | 12 | 16 | 296 | 6 | 330 |

S'y ajoutent la page 404, `sitemap.xml`, `robots.txt` et `llms.txt`.

L'hébergeur applique 331 redirections permanentes et une réécriture, écrites dans `vercel.json` :

- 17 variantes de casse des adresses actuelles (`/Home`, `/About`, `/PracticeAreas`, `/RendezVous`,
  `/practiceareas`, `/ressources` et les autres) vers l'adresse du plan du site ;
- `/Ressources/<fiche>` et `/Dossiers/<thème>` vers leur adresse en minuscules ;
- `/nl/Ressources` et `/en/Ressources` vers l'index de la langue ;
- les 2 fiches archivées, dans les trois langues, vers la fiche nommée dans `redirect_vers` (6 règles) ;
- les 304 anciennes adresses `/Article?id=<numéro>` vers la fiche correspondante ;
- la réécriture : `/functions/sitemap`, adresse du plan du site actuel, répond avec `sitemap.xml`.

## 4. Contenu des fiches

- Les enregistrements Article (304), ArticleTraduction (592) et PresseArticle (2) ont été lus par l'API
  publique de Base44, page par page, et enregistrés tels quels dans `data/base44-export`. Une nouvelle
  lecture, le 21 décembre à 01 h 14 UTC, a rendu des enregistrements identiques ; la dernière modification
  date du 20 décembre à 14 h 41 UTC. Chaque fiche est ensuite écrite dans `src/content/fiches/<langue>`,
  avec tous ses textes, y compris essentiel, avant, après et références.
- Règle de publication appliquée : 296 fiches publiées (`retiree` faux et `statut` différent de `archive`),
  6 fiches retirées, 2 fiches archivées dont l'adresse redirige vers `redirect_vers`.
- Le contrôle `npm run check:content` prouve que les 898 fichiers de fiches et d'articles de presse sont égaux
  à leur enregistrement. Un second contrôle a vérifié les 10 179 textes des 906 pages de fiches construites,
  sans écart, et l'absence du texte des fiches retirées dans leurs pages.

## 5. Langues

- Le français reste aux adresses actuelles. Le néerlandais et l'anglais suivent la même structure sous `/nl`
  et `/en` ; les noms des fiches restent ceux du français. L'index des fiches est `/nl/ressources` et
  `/en/ressources`.
- Chaque page porte des liens hreflang vers ses trois versions et vers le français comme version par
  défaut, et sa propre adresse canonique. Le sélecteur de langue est fait de liens.
- Une fiche sans traduction pour une partie affiche le texte français de cette partie, comme le site actuel.
- `src/config/site.ts` décrit un second site, desaeger.fr, en français et en anglais. Il n'est pas construit.
  Les étapes pour le produire sont dans le README. Un essai sans filtre de juridiction a passé le contrôle de
  construction ; avec les seules juridictions françaises, il reste deux décisions à prendre (liens entre
  fiches et thèmes vides), décrites dans le README.

## 6. Présentation

Les pages du site actuel ont été enregistrées dans un navigateur en français, néerlandais et anglais, à six
largeurs (390, 700, 820, 1100, 1440 et 1920 pixels), puis comparées à la reconstruction élément par
élément : position, taille, styles calculés, classes, attributs et texte. Des captures côte à côte ont été
comparées au pixel à la largeur téléphone (390) et bureau (1440). Pour ces comparaisons, l'avis des
formulaires était retiré et leurs champs réactivés, afin de mesurer le reste de la page. Les attributs
d'accessibilité ajoutés (différence 34) sont écartés de la comparaison ; ils ne changent pas l'affichage.

| Comparaison | Comparaisons | Écarts relevés |
| --- | --- | --- |
| Pages, cadre compris | 198 | 948 |
| Page de rendez-vous | 18 | 117 |
| Pages de dossiers, néerlandais et anglais | 96 | 0 |
| Pages de dossiers, français, autres largeurs | 64 | 0 |
| Fiches | 270 | 0 |
| Adresses en majuscules du menu actuel | 36 | 176 |
| Pages particulières (`?page=N`, fiche retirée, 404) | 21 | 6 |

Chaque écart relevé a une cause connue :

- 893 viennent du menu, qui marque la page courante (point 22 des différences) ;
- 258 viennent de la page d'accueil, où les formulations écartées manquent : deux textes sont plus courts et
  la suite de la page se décale ;
- 90 sont les dates de la liste de rendez-vous du jour de la capture ;
- 6 sont les titres des pages `/Ressources?page=N`.

Captures côte à côte : sur 40 paires, 37 ont exactement la même hauteur. Les trois autres sont la page
d'accueil sur téléphone, plus courte de 60 pixels pour la même raison. Hors page d'accueil, les pixels
différents se limitent à la bande du logo et du menu, soit 0,07 % de la page au plus.

Le logo et les quatre photos sont copiés dans le dépôt (`public/images`, `src/assets/images`). Aucune image ni
aucun fichier n'est chargé depuis Base44, Supabase ou Unsplash ; le contrôle de construction échoue si une
telle adresse apparaît.

## 7. Référencement

- Titres, descriptions, mots-clés, balises Open Graph et Twitter, adresses canoniques et données
  structurées sont repris du site actuel, sauf les écarts listés à la section 13. Les 89 adresses
  canoniques françaises comparées sont identiques.
- `sitemap.xml` compte 972 entrées : les 324 premières sont celles du plan actuel, dans le même ordre et avec
  les mêmes valeurs (lastmod, changefreq, priority), suivies des mêmes pour le néerlandais et l'anglais.
  Chaque entrée porte ses liens hreflang.
- `robots.txt` reprend celui du site actuel ; la ligne Sitemap nomme `/sitemap.xml`.
- `llms.txt` reprend celui du site actuel, avec le lien du plan corrigé et une section « Autres langues ».

## 8. Formulaires : état actuel et options

Les deux formulaires du site actuel envoient leurs données à Base44. Dans la reconstruction, ils gardent leur
aspect, leurs champs sont désactivés, et un avis donne le téléphone et l'adresse électronique des bureaux de
Liège et de Paris. Rien n'est envoyé nulle part.

Un point pèse sur le choix : un visiteur d'un cabinet pénaliste peut décrire des faits pénaux dans son
message, soit des données relatives aux infractions (article 10 du RGPD), voire des données de catégorie
particulière (article 9). Deux services exclusivement européens l'interdisent dans leurs conditions.

Prix relevés sur les pages officielles des fournisseurs les 20 et 21 décembre 2026. La TVA n'est mentionnée
que lorsque la page la précise.

### Formulaire de contact

| Option | Coût | Lieu des données | Remarques |
| --- | --- | --- | --- |
| A. Pas de formulaire : téléphone et adresses électroniques des deux bureaux (état actuel de la reconstruction) | 0 | Aucune donnée sur le site ; les messages arrivent dans la messagerie du cabinet | Rien à maintenir. |
| B. Form.taxi (Autriche) | Gratuit jusqu'à 40 envois par mois, usage commercial admis ; Standard 18,50 par mois, ou 15 par mois payé à l'année (montants affichés avec « $ », devise non précisée) | Hébergement à Dresde (Allemagne), e-mails par Mailjet dans l'Union, aucun transfert hors Union ; conservation 30, 90 ou 365 jours | Formulaire HTML simple, sans script. La recherche n'a pas relevé de clause sur les données pénales : à vérifier dans ses conditions avant tout choix. |
| C. Petite fonction sur l'hébergeur, qui envoie le message par e-mail via Scaleway (Paris) | Vercel Pro 20 USD par mois hors TVA, nécessaire de toute façon pour un site professionnel sur Vercel ; Scaleway : 300 e-mails gratuits par mois, puis 0,25 EUR les 1 000 | Fonction exécutée à Paris ; Vercel est une société américaine dont l'accord de traitement situe le traitement principal aux États-Unis ; e-mail émis depuis Paris ; rien n'est stocké hors de la messagerie du cabinet | Développement et entretien à prévoir, ainsi qu'une protection contre les envois automatiques. |
| D. Forminit (Royaume-Uni) | Gratuit jusqu'à 250 envois par mois ; Pro 19 USD par mois ou 190 USD par an | AWS Irlande | Accord de traitement signé sur demande. |
| E. Formspark (Belgique) | 25 USD une seule fois pour 50 000 envois | AWS Irlande et Allemagne | Ses conditions excluent les antécédents pénaux et les données de catégorie particulière : inadapté. |
| F. Garder Base44 pour les deux formulaires | Starter 16 USD par mois payé à l'année, 20 USD au mois | États-Unis par défaut ; Union européenne seulement avec l'offre Business, dont le prix n'est pas affiché | Les envois peuvent servir à entraîner des modèles d'IA, sauf avec l'offre Enterprise. |

Écartés pour la même raison ou parce que les données partent hors d'Europe : Basin (conditions qui excluent les
données des articles 9 et 10), Formspree (États-Unis), Web3Forms (Inde et États-Unis), Formcarry (e-mails et
filtre antispam aux États-Unis), Jotform (société américaine).

### Prise de rendez-vous

| Option | Coût | Lieu des données | Remarques |
| --- | --- | --- | --- |
| A. Zeeg (Berlin) | Starter gratuit, deux pages de réservation (une par bureau) ; Professional 12 EUR par utilisateur et par mois, 10 EUR payé à l'année, hors TVA | Centres de données de Telekom en Allemagne ; e-mails par Brevo (Berlin) | Lien d'annulation dans l'e-mail. Accord de traitement automatique. Zeeg propose aux professions tenues au secret un accord complémentaire, rédigé pour le secret professionnel allemand ; son adaptation au droit belge ou français n'est pas documentée. |
| B. meetergo (Allemagne) | Gratuit pour 3 types de rendez-vous ; Light 12,90 EUR par personne et par mois payé à l'année, hors TVA | Serveurs Hetzner à Nuremberg | Annulation par lien, sans compte. |
| C. Zoho Bookings (Zoho Corporation B.V., Pays-Bas) | Basic 8 EUR par utilisateur et par mois, 6 EUR payé à l'année, plus TVA ; l'offre gratuite n'a qu'un type de rendez-vous | Centre de données européen : Amsterdam, secours à Dublin | Accord de traitement sur demande par e-mail. |
| D. Microsoft Bookings | Inclus dans plusieurs offres Microsoft 365 (prix non relevés) | Exchange Online, dans la zone Union européenne ou France | À privilégier si le cabinet utilise déjà Microsoft 365. |
| E. Pages de réservation de Google Agenda | Google Workspace Business Standard : 13,60 EUR par utilisateur et par mois à l'année, 16,20 EUR sans engagement | Région de données Union européenne possible à partir de cette offre | À privilégier si le cabinet utilise déjà Google Workspace. |
| F. Cal.com | Hébergement européen seulement avec l'offre Organizations : 28 USD par utilisateur et par mois payé à l'année | États-Unis pour les offres gratuite et Teams | |

Écartés parce que les données sont hors d'Europe : Calendly, TidyCal, YouCanBookMe (États-Unis) et
SimplyBook.me (centres au Canada, en France et à Singapour, sans choix avant l'offre Enterprise).

### Recommandation

- Rendez-vous : Zeeg, offre gratuite, avec une page par bureau, ouverte par un simple lien depuis la page
  actuelle de rendez-vous, sans script tiers sur le site. Si le cabinet utilise déjà Microsoft 365 ou
  Google Workspace, leur outil de réservation garde les données chez un fournisseur déjà sous contrat : il
  passe alors avant Zeeg.
- Contact : Form.taxi Standard avec une conservation de 30 jours, si ses conditions admettent les données
  pénales ; sinon l'option C si le site est hébergé chez Vercel Pro, ou l'option A.

Dans tous les cas, avant la bascule : exporter de Base44 les rendez-vous à venir et prévenir les personnes
concernées, car leurs liens d'annulation (`/rendez-vous?cancel=…`) n'annuleront plus rien.

J'attends votre choix avant de construire quoi que ce soit.

## 9. Formulations écartées

La phrase sur le « taux de succès exceptionnel » et les mots « spécialisé en droit pénal » ne figurent dans
aucune page ni aucun fichier produit, en français, néerlandais et anglais. Le contrôle de construction échoue
si l'une de ces formulations réapparaît. Places qui attendent votre texte :

- première phrase de la description et du texte d'accueil, aujourd'hui « Cabinet d'avocats à Liège et à
  Paris. » (en ligne : « Cabinet d'avocats spécialisé en droit pénal à Liège et à Paris. ») ;
- texte de la carte « Expertise reconnue », aujourd'hui vide (en ligne : « Des années d'expérience en droit
  pénal avec un taux de succès exceptionnel. ») ;
- description du cabinet dans les données structurées, aujourd'hui « Cabinet d'avocats à Liège et à Paris /
  Advocatenkantoor te Luik en Parijs. ».

## 10. Limites respectées et version de test

- Tout le travail est sur la branche `claude/wonderful-cerf-m4eto2`. Aucune demande de fusion n'a été ouverte.
- Base44 n'a été que lu : pages publiques et API de lecture. Le domaine desaeger.be est toujours servi par
  Base44 (vérifié le 21 décembre à 01 h 03 UTC).
- Toute construction autre que celle de production est fermée aux moteurs de recherche par trois moyens :
  `noindex, nofollow` sur chaque page, `robots.txt` qui interdit tout, et l'en-tête `X-Robots-Tag` envoyé par
  l'hébergeur sur tout autre domaine que desaeger.be.
- Le dépôt `wds-art77/desaeger` est relié à un projet Vercel nommé « desaeger ». L'envoi du premier
  instantané, le 21 décembre à 00 h 20 UTC, y a déclenché un déploiement automatique, servi à l'adresse
  https://desaeger.vercel.app. Cette version est publique mais fermée aux moteurs par les trois moyens
  ci-dessus (vérifié). Je n'avais pas vérifié ce lien avec Vercel avant l'envoi. Chaque envoi sur cette
  branche met cette adresse à jour, y compris l'envoi de cette version.
- Le connecteur Vercel de cette session refuse son jeton : je n'ai pu lire ni l'offre du projet, ni ses
  domaines, ni ses réglages.
- Le dépôt `wds-art77/desaeger` est public.

## 11. Contrôles effectués

| Contrôle | Résultat |
| --- | --- |
| Fichiers de contenu comparés aux enregistrements Base44 | 898 fichiers identiques |
| Textes des fiches dans les pages construites | 906 pages, 10 179 textes, aucun écart |
| Contrôle de construction : adresses du plan actuel, liens internes, titres, adresses canoniques, liens hreflang, formulations écartées, anciennes adresses d'images, fermeture aux moteurs, sitemap, configuration de l'hébergeur | réussi : 991 pages, 972 entrées de sitemap |
| Validation HTML (html-validate) des 991 pages | aucun message, ni erreur ni recommandation |
| Liens internes du site actuel | les 338 liens relevés mènent à une page ou à une redirection vers une page |
| Revue indépendante en quatre axes (règles, comportement, sécurité, fidélité), chaque remarque contre-vérifiée | 32 remarques : 29 confirmées, 2 réfutées, 1 incertaine ; 6 points ajoutés par les contre-vérificateurs (section 12) |
| Vérification des corrections par trois autres relecteurs, sur la nouvelle construction | 31 vérifications : 28 corrections confirmées, 3 en partie ; 8 points nouveaux, dont 7 corrigés (section 12) |
| Comportement de la construction finale, comparé à la version précédente | menu : 256 cas de souris et de toucher identiques ; aucun toucher perdu sous le menu ouvert ; menu ouvert entièrement dans l'écran dans 24 cas sur 24 ; focus du clavier caché sous la barre du menu : aucun ; aucun saut de page quand le focus revient dans la barre ; pagination de l'index : 96 cas identiques ; liens de langue de l'index : aucun échec |
| Simulation d'anciens navigateurs dans Chromium : Safari 15.0 à 15.3, et navigateurs sans la propriété « inset » | mise en page identique à celle d'un navigateur récent dans 64 cas sur 64 ; photo d'accueil et voile à leur place |

## 12. Revue indépendante et corrections

Quatre relecteurs indépendants ont examiné le travail, chacun sous un angle : respect des règles de votre
demande, comportement et accessibilité, hébergement et sécurité, fidélité au site actuel. Chaque remarque a
été contre-vérifiée par un second relecteur, qui pouvait la confirmer, la réfuter ou en ajouter. Sur 32
remarques, 29 ont été confirmées, 2 réfutées et 1 est restée incertaine ; les contre-vérificateurs ont
ajouté 6 points. Après les corrections, trois autres relecteurs ont vérifié chacune d'elles sur la nouvelle
construction.

Corrigé :

- Sans JavaScript, sur téléphone et tablette, le menu ouvert restait fixé en haut de l'écran pendant le
  défilement et en couvrait de la moitié à la totalité selon la taille de l'écran ; un toucher sur le texte
  ouvrait une autre page. Dans ce cas, la barre du menu reste désormais en haut de la page.
- D'après une simulation, Safari et iOS avant la version 16.4 et Chrome avant la version 104 auraient
  affiché la mise en page du téléphone à toutes les largeurs : la feuille de style écrivait ses seuils sous
  une forme que ces navigateurs ne lisent pas. Elle reprend la forme du site actuel. Le même réglage
  rétablit, dans Safari avant 15.4, la rotation des flèches de la FAQ et la place de l'icône de recherche.
- Les images étaient en WebP, que Safari n'affiche pas sur les Mac antérieurs à macOS 11 ; elles sont en
  JPEG, comme en ligne.
- Les en-têtes de sécurité du site actuel manquaient : interdiction d'afficher les pages dans le cadre d'un
  autre site, `nosniff` et politique de référent. `vercel.json` les envoie.
- Index des fiches : après un clic sur un numéro de page au clavier, le focus se perdait ; il passe
  désormais à la liste des fiches.
- Accessibilité, en partie absente aussi du site actuel : étiquettes liées aux champs des formulaires, nom
  du menu principal, icônes cachées aux lecteurs d'écran, liens de langue nommés par leur texte visible,
  passages français des pages néerlandaises et anglaises marqués comme français, lien vide du bouton
  « Rendez-vous » rendu inactif sur téléphone, menu ouvert qui défile dans l'écran quand le téléphone est
  tenu en largeur, menu qui se ferme quand le focus du clavier le quitte, focus du clavier jamais caché sous
  la barre du menu.
- L'avis des formulaires présente ses numéros et adresses électroniques sous forme de liens.
- Les liens de langue de l'index des fiches gardent le numéro de page quand aucune recherche ni aucun filtre
  n'est actif.
- Construction : un fichier `.env` pouvait ouvrir une version aux moteurs sans que le contrôle le signale ;
  le contrôle échoue désormais dans ce cas. Les statistiques anonymes d'utilisation d'Astro sont coupées.
- Les liens des articles de presse doivent commencer par `http://` ou `https://`, et l'import vérifie la date
  et l'identifiant d'un article avant d'écrire son fichier.
- Photo du portrait : les données de l'appareil photo (modèle, numéros de série du boîtier et de
  l'objectif, date de prise de vue) sont retirées du fichier, sans changer un seul pixel. Elles restent dans
  la photo du site actuel et dans le premier envoi du dépôt (question 19).
- Serveur local de vérification : il garde les paramètres d'adresse lors des redirections, envoie les
  en-têtes de l'hébergeur, refuse les adresses malformées au lieu de s'arrêter et n'écoute que la machine
  elle-même.
- Préparation de desaeger.fr : chaque site peut avoir ses propres paramètres régionaux (`fr_FR` au lieu de
  `fr_BE`), et le README décrit la configuration d'hébergement à prévoir pour un second site.
- Bascule : la procédure (section 15) précise que desaeger.be doit rester le domaine principal, faute de quoi
  toutes les pages seraient fermées aux moteurs, et ajoute les vérifications à faire.

Vérification des corrections : les trois relecteurs suivants ont fait 31 vérifications, certaines
corrections étant examinées sous deux angles. 28 confirment la correction, 3 ne la confirment qu'en partie.
Ils ont aussi relevé 8 points nouveaux : 4 venaient de mes propres corrections, 2 étaient des restes de
corrections incomplètes et 2 existaient déjà. Les 7 premiers ci-dessous sont corrigés et vérifiés sur la
construction finale, sauf le démarrage sous Windows, que je ne peux pas essayer ici :

- Sur une tablette ou un téléphone Android, menu ouvert, un toucher sur un lien ou une question visible sous
  le menu était perdu : le menu se fermait et la page bougeait sous le doigt. Le menu ne se ferme plus
  qu'au clavier, avec la touche Tab.
- La règle qui garde le focus du clavier sous la barre du menu faisait remonter la page quand le focus
  revenait dans la barre, et déplaçait la page quand on ouvrait le menu tout en haut. Elle ne s'applique
  plus que lorsque le focus est dans le contenu de la page.
- `npm run dev` et `npm run build` ne démarraient plus dans l'invite de commandes de Windows. La coupure des
  statistiques d'Astro est passée dans la configuration du site.
- Le contrôle d'une construction ouverte aux moteurs, lancé seul, échouait en accusant un fichier `.env` ;
  son message indique maintenant la commande à utiliser.
- Sur un téléphone tenu en largeur, en haut de page, le bas du menu ouvert dépassait encore l'écran. Sa
  hauteur se règle à l'ouverture.
- Une adresse malformée pouvait encore arrêter le serveur local de vérification.
- Dans Safari avant 14.1 et Chrome avant 87, la photo d'accueil et son voile bleu se plaçaient mal, dès la
  première version. La feuille de style écrit désormais les quatre côtés, comme le site actuel.
- Reste : dans le formulaire de rendez-vous, désactivé, l'étiquette « Bureau » ne désigne aucun champ et les
  boutons Liège et Paris ne sont pas groupés, comme sur le site actuel. À reprendre quand le formulaire
  sera reconstruit.

Laissé à votre décision : le contraste de plusieurs petits textes gris (question 20), les déploiements
automatiques de la version de test (question 18) et le caractère public du dépôt (question 19).

Réfuté ou incertain : l'en-tête `X-Robots-Tag` s'applique bien à tous les domaines autres que desaeger.be,
`www` compris ; les 4 redirections des fiches archivées en néerlandais et en anglais, jugées non
nécessaires, sont gardées parce qu'elles ne coûtent rien. Reste incertain l'affichage de la liste des
fichiers de `/_astro` et `/images` sur Vercel, qui dépend d'un réglage du projet : à vérifier (section 15).

Notes :

- `npm audit` signale 4 avis de gravité modérée dans `css-what`, que l'outil `svgo` utilise lors de la
  construction pour les fichiers SVG importés. Le site n'en importe aucun et rien de cela n'atteint les
  pages. Le correctif proposé par npm est une ancienne version d'Astro : à revoir avant la bascule.
- Le fichier `logo.png`, repris tel quel du site actuel et utilisé pour les aperçus de partage, porte dans
  ses métadonnées la mention « Made with Google AI » et la marque d'une image produite par un outil d'IA.
- Les constructions faites pendant ce travail, avant cette correction, ont pu envoyer à Astro des
  statistiques anonymes d'utilisation : versions, système, empreinte anonyme du projet, sans contenu de page.

## 13. Différences avec le site actuel

Adresses

1. Le néerlandais et l'anglais ont leurs propres adresses sous `/nl` et `/en`. En ligne, toutes les langues
   partagent la même adresse ; la langue est choisie par un bouton et gardée dans le navigateur.
2. Chaque langue a sa propre adresse canonique et des liens hreflang. En ligne, l'adresse canonique est
   toujours française et og:locale toujours fr_BE.
3. Le sélecteur de langue est fait de liens ; en ligne, de boutons.
4. L'index des fiches est en minuscules en néerlandais et en anglais (`/nl/ressources`, `/en/ressources`),
   alors que le français garde `/Ressources`.
5. Les variantes de casse (`/Home`, `/About`, `/FAQ`, `/practiceareas` et les autres) redirigent vers l'adresse
   du plan du site. En ligne, le routeur ignore la casse et affiche la page à ces adresses.
6. Les anciennes adresses `/Article?id=<numéro>` redirigent vers la fiche correspondante.
7. Les deux fiches archivées redirigent vers la fiche nommée dans `redirect_vers`, dans les trois langues.
8. Les six fiches retirées affichent l'avis du site actuel (« Fiche en cours de vérification »), sans aucun
   texte de la fiche, et sont fermées aux moteurs. Leurs balises de description et Open Graph décrivent cet
   avis ; en ligne, elles reprennent la description générale du constructeur, qui contient des mots écartés.
9. Une adresse inconnue répond avec le code 404 et la page « introuvable » du site actuel, en français. En
   ligne, le serveur répond 200 et affiche selon le cas « Fiche introuvable. », « Ce dossier n'existe pas. » ou
   un avis d'administration.
10. `/Ressources?page=N` : un seul fichier sert toutes les pages. Le titre, l'adresse canonique et le fil
    d'Ariane sont ceux de la page 1 ; en ligne, le titre se termine par « page N » et l'adresse canonique
    garde `?page=N`. Les 296 fiches sont toutes dans le HTML de `/Ressources`.
11. `/functions/sitemap` répond avec le contenu de `sitemap.xml`.

Textes et données structurées

12. Les formulations écartées sont retirées (section 9). Sur téléphone, la page d'accueil est plus courte de
    60 pixels.
13. Fil d'Ariane des données structurées des fiches, en néerlandais et en anglais : « Home », puis
    « Artikelen » ou « Resources ». En ligne, « Accueil » et « Ressources » dans toutes les langues.
14. Second fil d'Ariane des fiches (celui de la plateforme) : la deuxième étape pointe vers `/Ressources` ; en
    ligne vers `/ressources`, qui redirige désormais.
15. Les deux fiches qui remplacent une fiche archivée nomment leur propre adresse en dernière étape du fil
    d'Ariane ; en ligne, l'ancienne adresse archivée, qui redirige vers elles.
16. La fiche « Secteur de la santé : cadeaux de l'industrie et conflits d'intérêts » a le fil d'Ariane à trois
    étapes des autres fiches ; en ligne, deux étapes dont la seconde, « Article », pointe vers
    `/Article?id=281`.
17. La page 404 n'a ni balises Open Graph ni données structurées ; en ligne, celles du constructeur, dont la
    description contient des mots écartés.
18. twitter:url donne l'adresse de chaque page ; en ligne, la page d'accueil l'écrit sans barre finale.
19. og:image, twitter:image et le logo des données structurées pointent vers `/images/logo.png`, copie locale ;
    en ligne, vers une adresse Supabase.
20. Le manifeste d'application et les balises d'application mobile sont abandonnés : la description du
    manifeste contenait des mots écartés.
21. L'année du pied de page est fixée à la construction ; en ligne, elle est calculée dans le navigateur. Il
    faudra reconstruire le site après le 1er janvier.

Présentation et comportement

22. Le menu marque la page courante à l'adresse du plan du site. En ligne, il ne la marque qu'à l'adresse en
    majuscules (`/FAQ`, `/Contact` et les autres) et jamais sur la page d'accueil.
23. Les boutons placés dans des liens (`<a><button>`) deviennent des `<a><span>` de même aspect, ce qui rend le
    HTML valide.
24. Les parties dépliables des domaines d'intervention et de la FAQ utilisent des éléments `details` et
    `summary` : même aspect, et elles fonctionnent sans JavaScript.
25. L'index des fiches porte quelques attributs de plus pour son script (identifiants et attributs `data`).
    Sans JavaScript, toutes les fiches restent listées et la recherche est masquée.
26. Sans JavaScript, le menu du téléphone s'affiche ouvert, en haut de la page ; la barre du menu ne reste
    alors pas fixée en haut de l'écran pendant le défilement.
27. Les images sont des copies locales en JPEG, comme en ligne, réduites à la taille d'affichage ; la photo
    d'accueil garde ses 1024 pixels de large. La photo du portrait n'a plus les données de l'appareil photo.
28. Aucune mesure d'audience. En ligne, Base44 enregistre les pages vues et chaque visite interroge Base44.
29. Les formulaires gardent leur aspect avec les champs désactivés et un avis dont les numéros et adresses
    sont des liens ; la page de rendez-vous n'a plus de liste de dates. En ligne, la liste propose les jours
    ouvrables à partir du lendemain, jours fériés compris.

Fichiers pour les moteurs

30. `sitemap.xml` compte 972 entrées au lieu de 324 : les adresses néerlandaises et anglaises s'ajoutent. Un
    thème de dossier sans fiche publiée n'y figurerait pas ; aujourd'hui, les seize en ont.
31. `robots.txt` nomme `/sitemap.xml` au lieu de `/functions/sitemap`. Les versions de test interdisent tout.
32. `llms.txt` a un lien de plan corrigé et une section « Autres langues ». Il mentionne encore la prise de
    rendez-vous en ligne et le formulaire de contact.
33. Les versions de test sont fermées aux moteurs (section 10).

Accessibilité, comportement et en-têtes

34. Attributs d'accessibilité ajoutés : étiquettes liées aux champs (`for` et `id`), type `text` écrit sur
    les champs de texte, icônes cachées aux lecteurs d'écran (`aria-hidden`), liens de langue nommés par leur
    texte visible (FR, NL, EN), menu principal nommé, champ de recherche nommé par sa seule étiquette,
    passages français des pages néerlandaises et anglaises marqués `lang="fr"`, lien du bouton
    « Rendez-vous » invisible et inactif sur téléphone (en ligne, il reste un arrêt du clavier sans nom).
    La comparaison de la section 6 écarte ces attributs.
35. Le menu du téléphone se ferme quand le focus du clavier le quitte avec la touche Tab ; un toucher ou un
    clic sur la page le laisse ouvert, comme en ligne. Ouvert sur un écran bas, il s'arrête au bas de
    l'écran et défile à l'intérieur. Le focus du clavier dans la page s'arrête sous la barre du menu au lieu
    de passer dessous.
36. Index des fiches : un clic sur un numéro de page ramène en haut de la liste et y place le focus du
    clavier ; en ligne, la page ne défile pas et le focus reste sur le numéro.
37. Les liens de langue de l'index des fiches gardent le numéro de page quand aucune recherche ni aucun filtre
    n'est actif. En ligne, le changement de langue garde la page, la recherche et les filtres.
38. En-têtes de sécurité : les mêmes qu'en ligne, avec `frame-ancestors 'self'` au lieu de
    `https://desaeger.be`, ce qui revient au même sur desaeger.be. L'en-tête `Strict-Transport-Security` est
    ajouté par Vercel, avec une durée de deux ans au lieu d'un an.

## 14. Questions ouvertes

1. Textes de remplacement, en français, néerlandais et anglais, pour les trois places de la section 9.
2. Les titres « Nos spécialisations » et « Spécialisations complémentaires » (domaines d'intervention) et
   l'expression « spécialisation en théorie du droit » (À propos), avec leurs versions néerlandaises et
   anglaises, peuvent-ils rester ? Placés au-dessus de « Droit pénal », les deux titres disent à peu près ce
   que disent les mots écartés.
3. Des fiches contiennent « taux de succès est élevé » (médiation pénale, probation prétorienne) et
   « avocat spécialisé » (tribunal de police), sans viser le cabinet. Elles sont copiées sans changement,
   comme demandé : à garder ainsi ?
4. Dans le pied de page, le numéro +33 1 84 16 44 35 est précédé de « Tél. » en français et en néerlandais et
   de « Fax » en anglais, alors que les pages d'accueil et de contact le présentent comme télécopie. Faut-il
   écrire « Fax » ou « Télécopie » partout ?
5. Politique de vie privée et conditions d'utilisation : la date « mars 2026 », les passages sur les cookies et
   les données de navigation, la finalité « répondre à vos demandes de contact ou de rendez-vous » et les
   sous-traitants techniques sont à revoir une fois l'hébergeur et les formulaires choisis.
6. Formulaires : votre choix pour le contact et pour les rendez-vous (section 8).
7. Rendez-vous déjà pris sur Base44 : qui les exporte et prévient les personnes avant la bascule ?
8. Faut-il exclure les jours fériés et les fermetures de la prise de rendez-vous ? Le site actuel proposait le
   25 décembre et le 1er janvier.
9. Quelle boîte reçoit chaque formulaire (info@desaeger.be, info@desaeger.fr) ? Le visiteur doit-il recevoir
   un e-mail de confirmation avec un lien d'annulation ?
10. Les boutons « Prendre rendez-vous » mènent à `/contact`, comme sur le site actuel : à garder ou à diriger
    vers `/rendez-vous` ?
11. Menu : garder le marquage de la page courante, ou reproduire le site actuel ?
12. `/Ressources?page=N` : garder un seul fichier, ou produire une page par numéro avec des règles de
    l'hébergeur, pour retrouver le titre et l'adresse canonique du site actuel ?
13. Les trois fils d'Ariane corrigés (différences 15 et 16) : garder la correction, ou recopier les valeurs du
    site actuel ?
14. Photo d'accueil : le fichier fait 1024 pixels de large et s'affiche sur 1440 pixels ou plus. Un original
    plus grand serait plus net.
15. `justice.jpg` est une photo de la banque Unsplash : à garder ?
16. Après la bascule, comment les fiches seront-elles modifiées : directement dans les fichiers du dépôt, ou
    avec un outil d'édition à choisir ? Le script d'import ne sert que tant que Base44 reste en ligne.
17. Hébergement : quelle offre pour le projet Vercel ? Les conditions de Vercel réservent l'offre gratuite
    Hobby à un usage personnel et non commercial ; l'offre Pro coûte 20 USD par mois hors TVA. Vercel, société
    américaine, traitera aussi les adresses IP des visiteurs dans ses journaux, ce que la politique de vie
    privée devra mentionner (question 5). Pour que je puisse lire les réglages du projet, il faut reconnecter
    le connecteur Vercel.
18. La version de test https://desaeger.vercel.app est publique, fermée aux moteurs, et chaque envoi sur la
    branche la met à jour sans autre accord. À garder ainsi, à protéger par la protection d'accès de Vercel, à
    figer en coupant les déploiements automatiques (réglage `git.deploymentEnabled` de `vercel.json`, que je
    peux ajouter), ou à retirer ?
19. Le dépôt `wds-art77/desaeger` est public. Il contient l'export complet de Base44, statuts internes des
    fiches et textes des fiches retirées compris, déjà lisible sans connexion par l'API actuelle. Le premier
    envoi contient aussi les données de l'appareil photo du portrait, retirées depuis ; les effacer de
    l'historique demande de le réécrire. À garder public ou à rendre privé ?
20. Contraste : plusieurs petits textes gris (temps de lecture et thèmes des cartes de fiches, « Retour aux
    ressources », nombre de fiches sur fond bleu, chiffre de la page 404) sont sous le seuil de contraste
    WCAG AA, exactement comme en ligne. Faut-il les foncer légèrement (gris `slate-500` au lieu de
    `slate-400`), ce qui change un peu l'aspect ?

## 15. Étapes de la bascule, chacune après votre accord

1. Choisir l'hébergeur et son offre, puis vérifier la version de test : redirections, page 404, en-têtes, et
   réponse 404 à `/_astro` et `/images` (le réglage Directory Listing de Vercel doit être désactivé).
2. Mettre en place les formulaires choisis, revoir la politique de vie privée et `llms.txt`.
3. Relancer l'import si des fiches ont changé sur Base44, puis `npm run check`.
4. Exporter les rendez-vous à venir de Base44.
5. Choisir la branche de production du projet Vercel, aujourd'hui la branche de travail : une fois
   l'indexation ouverte, chaque envoi sur cette branche part en ligne.
6. Sur l'hébergeur, définir `SITE_INDEXING=open` pour l'environnement de production seulement.
7. Faire pointer desaeger.be vers l'hébergeur en le gardant comme domaine principal, `www.desaeger.be`
   redirigeant vers lui. Vérifier ensuite que `https://desaeger.be/about` n'envoie pas d'en-tête
   `x-robots-tag` et porte « index, follow », que `https://www.desaeger.be/` redirige vers
   `https://desaeger.be/`, puis vérifier les redirections et soumettre `sitemap.xml` à la Search Console.
8. Relancer `npm audit` et mettre Astro à jour si une version corrige `css-what`.
