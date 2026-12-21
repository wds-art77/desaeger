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
- Selon votre choix, le formulaire de contact passe par Form.taxi, offre gratuite, et la prise de
  rendez-vous par Zeeg.
  Form.taxi héberge ses données en Allemagne ; Zeeg les héberge en Allemagne, avec une copie de secours aux
  Pays-Bas, et fait passer ses pages par Cloudflare, société américaine (section 8). Le site est prêt ; il
  manque les trois adresses que les deux services donneront une fois vos comptes créés. D'ici là, les deux formulaires restent affichés avec
  leurs champs désactivés et les coordonnées des deux bureaux (section 8).
- La politique de vie privée nomme désormais l'hébergeur et, dès que leurs adresses sont inscrites, les deux
  services, en français, néerlandais et anglais. Elle attend votre relecture (question 5).
- desaeger.fr est servi par la même application Base44 que desaeger.be. Selon votre décision, il y reste
  pour l'instant : le travail sur desaeger.fr viendra une fois desaeger.be terminé. D'ici là, il affiche
  l'ancien site, avec ses formulaires et les formulations écartées (question 23).
- Les deux formulations écartées ne figurent dans aucune page ni aucun fichier du nouveau site. Les textes
  de remplacement que vous avez approuvés sont en place, en français, néerlandais et anglais (section 9).
- Rien n'a été modifié sur Base44 ni sur le domaine desaeger.be. L'envoi du travail sur le dépôt a toutefois
  déclenché un déploiement automatique sur Vercel, fermé aux moteurs de recherche (section 10).
- Une revue indépendante en quatre axes a relevé 32 remarques, dont 29 confirmées par une contre-vérification.
  Les corrections sont faites et vérifiées à nouveau (section 12). Une seconde revue, sur les formulaires,
  la politique de vie privée, mes textes et la bascule, a relevé 40 remarques, dont 38 confirmées ; elles
  sont corrigées (section 12). Ce qui relève de votre décision figure dans les questions ouvertes
  (section 14).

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
  publique de Base44, page par page, et enregistrés tels quels dans `data/base44-export`. Trois nouvelles
  lectures, le 21 décembre à 01 h 14, 19 h 17 et 20 h 37 UTC, ont rendu des enregistrements identiques ; la
  dernière modification date du 20 décembre à 14 h 41 UTC. Chaque fiche est ensuite écrite dans `src/content/fiches/<langue>`,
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
- 258 venaient de la page d'accueil, où manquaient alors les formulations écartées, avant l'insertion de vos
  textes de remplacement : deux textes étaient plus courts et la suite de la page se décalait ;
- 90 sont les dates de la liste de rendez-vous du jour de la capture ;
- 6 sont les titres des pages `/Ressources?page=N`.

Captures côte à côte : sur 40 paires, 37 avaient exactement la même hauteur. Les trois autres étaient la page
d'accueil sur téléphone, plus courte de 60 pixels pour la même raison. Hors page d'accueil, les pixels
différents se limitaient à la bande du logo et du menu, soit 0,07 % de la page au plus.

Après l'insertion de vos textes de remplacement (section 9) et du nouveau texte de la page de rendez-vous
(question 21), la page d'accueil et la page de rendez-vous ont été comparées à nouveau, dans les trois
langues, sur téléphone et sur ordinateur, de la même manière :
les 12 captures ont exactement la hauteur des pages en ligne. Les écarts restants sont les textes changés
et le marquage du menu. Sur ordinateur, en français et en néerlandais, le texte de la carte « Expertise
reconnue » occupe deux lignes au lieu d'une, sans changer la hauteur de la page.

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

## 8. Formulaires

Votre choix, le 21 décembre 2026 : Form.taxi pour le formulaire de contact et Zeeg, offre gratuite, pour la
prise de rendez-vous.

### Ce qui est construit

- Contact. Le formulaire garde l'aspect, les champs et les textes du site actuel. Il envoie ses données à
  Form.taxi, sans script. Form.taxi transmet par e-mail aux adresses choisies dans son tableau de bord
  chaque demande que son filtre ne classe pas comme indésirable, puis ramène le visiteur sur la page de contact, où s'affiche, dans le même encadré vert,
  le message de confirmation du site actuel (« Votre demande a été envoyée avec succès. Nous vous
  contacterons rapidement. »), qui reçoit le focus du clavier. L'objet de l'e-mail nomme le site et la
  langue de la page, par exemple « Demande de consultation, site desaeger.be en néerlandais », et le bouton
  Répondre s'adresse au visiteur. Le message est limité à 9 000 caractères : Form.taxi transmet au plus
  10 000 caractères par champ, et un navigateur compte un retour à la ligne pour un caractère mais en
  envoie deux. Un champ caché, que les visiteurs ne voient pas, piège les envois automatiques une fois activé dans
  Form.taxi (section 15, A6) ; le filtre antispam de Form.taxi s'y ajoute. Sous le message, une ligne
  nouvelle demande de n'écrire dans le formulaire aucune donnée sensible, ni sur soi ni sur une autre
  personne (raison plus bas) ; le champ « Type d'affaire » et le message y renvoient pour les lecteurs
  d'écran.
- Rendez-vous. La page garde son titre ; son texte d'introduction dit désormais que la confirmation et le
  lien d'annulation arrivent par e-mail (question 21). La carte du formulaire propose deux boutons, Liège et
  Paris, qui ouvrent chacun la page de réservation Zeeg du bureau : le visiteur y choisit le jour et
  l'heure parmi les plages libres de votre agenda, puis reçoit de Zeeg la confirmation par e-mail, avec un
  lien pour annuler ou déplacer le rendez-vous. Une ligne nouvelle l'explique. Le site ne charge aucun
  script de Zeeg. Zeeg affiche une page de réservation dans une seule langue, réglée sur la page, qui est
  aussi celle de l'e-mail de confirmation ; sur les pages néerlandaise et anglaise, la ligne nomme cette
  langue (« De reserveringspagina en de bevestigingsmail zijn in het Frans. »).
- Tant que les adresses des comptes ne sont pas inscrites dans `src/config/site.ts`, les deux formulaires
  restent affichés comme aujourd'hui, champs désactivés, avec l'avis et les coordonnées des bureaux. Il
  suffit d'y inscrire les trois adresses et de reconstruire ; la construction refuse une adresse qui ne
  serait pas une adresse `https` de form.taxi ou de zeeg.me, et la même page Zeeg pour les deux bureaux.
- La politique de vie privée ne décrit un service qu'une fois son adresse inscrite : tant que le contact ou
  les rendez-vous ne passent pas par Form.taxi ou Zeeg, les passages qui les concernent n'apparaissent pas.

### Ce que disent les deux services (pages officielles lues le 21 décembre 2026)

Form.taxi

- Exploitant : wrkt*biz, entreprise individuelle de Reinhard Söllradl, Brandstatt 9, 4070 Eferding
  (Autriche), TVA ATU62305357.
- Données : hébergées chez ALL-INKL.COM, dans un centre de données de Dresde (Allemagne) ; e-mails envoyés
  par Mailjet dans l'Union ; aucun transfert hors de l'Union selon sa politique de confidentialité, que son
  accord de traitement admet toutefois aux conditions des articles 44 et suivants du RGPD. Chaque envoi
  garde aussi l'adresse IP, le navigateur, la date et la page d'origine. Durée de conservation réglable à
  30, 90 ou 365 jours, 365 par défaut. Un envoi classé indésirable ne donne lieu à aucun e-mail et est
  effacé après un mois.
- Accord de traitement : il se crée dans le tableau de bord (Privacy, puis Create contract), sans signature
  manuscrite. Sa clause 7 exclut les données de catégorie particulière de l'article 9 du RGPD (santé,
  origine, opinions, convictions, vie sexuelle et autres) et oblige le client à concevoir ses formulaires
  et à avertir les visiteurs pour qu'ils n'en envoient pas, en particulier dans les champs libres. Si de
  telles données arrivent malgré tout, le prestataire n'est pas en faute et le client le garantit contre
  toute réclamation de tiers qui en découlerait. Ni cet accord, ni les conditions générales, ni la politique de
  confidentialité ne parlent des données pénales (article 10) ou du secret professionnel. La ligne sous le
  message répond à l'obligation de la clause 7 ; elle n'empêche pas un visiteur d'écrire ce qu'il veut.
- Prix pour une entreprise belge, d'après les prix publics de Paddle, revendeur de Form.taxi : Standard
  15,00 EUR par mois TVA comprise (12,40 EUR hors TVA), ou 144,00 EUR par an TVA comprise (119,01 EUR hors
  TVA). Le site de Form.taxi affiche 18,50 USD par mois, ou 15 USD par mois payés à l'année. L'offre
  gratuite (40 envois par mois, archive visible 30 jours) peut suffire au début ; au-delà de 40 envois dans
  le mois, les envois sont gardés mais leur contenu n'est visible qu'après le passage à une offre
  supérieure, et la documentation ne dit pas si les e-mails partent encore.

Zeeg

- Zeeg GmbH, Friedrichstraße 155, 10117 Berlin, registre HRB 253807 (Amtsgericht Berlin-Charlottenburg).
- Données : centres de données de Telekom en Allemagne, site de secours aux Pays-Bas ; e-mails envoyés par
  Brevo (Sendinblue GmbH, Berlin). L'accord de traitement s'applique à toutes les offres, gratuite comprise.
  Zeeg ne supprime de lui-même ni les rendez-vous ni les contacts : le cabinet les supprime quand il le veut.
- Le site de Zeeg et ses pages de réservation passent par Cloudflare (États-Unis), qui y traite l'adresse IP
  et des données de journal, conservées le plus souvent moins de 24 heures, au titre du cadre de protection
  des données entre l'Union européenne et les États-Unis. Cloudflare ne figure pas dans la liste des
  sous-traitants de l'accord de traitement de Zeeg.
- La langue d'une page de réservation est aussi celle de l'e-mail de confirmation.
- Offre gratuite Starter, sans limite de durée : deux pages de réservation individuelles, un agenda relié
  (Google Workspace accepté ; les rendez-vous de l'agenda bloquent les plages), e-mail de confirmation à vous
  et au visiteur, avec liens d'annulation et de déplacement, jours fériés et absences. Pas de rappel
  automatique avant le rendez-vous : il faut l'offre Professional (12 EUR par utilisateur et par mois,
  10 EUR payés à l'année, hors TVA). La marque Zeeg reste visible sur les pages gratuites.
- Un compte gratuit sans rendez-vous ni connexion pendant trois mois est suspendu, puis supprimé un mois
  plus tard.
- Les jours fériés et les absences s'appliquent à toutes les pages du compte : bloquer les jours fériés
  belges et français, ou noter une absence, ferme les deux bureaux ces jours-là. Pour fermer un seul bureau
  un jour donné, une exception de date posée dans les heures propres de sa page (Custom hours) suffit ;
  posée sur un planning de disponibilités, elle vaut pour toutes les pages qui l'utilisent.
- Zeeg propose aux professions tenues au secret un accord de confidentialité en plus de l'accord de
  traitement ; ses pages le décrivent pour le secret professionnel du droit pénal allemand (§ 203 StGB) et
  aucune ne dit s'il est proposé aux avocats belges ou français. À demander à Zeeg.

### Options étudiées

Les deux tableaux ci-dessous reprennent les options présentées avant votre choix.

Un point pèse sur le choix : un visiteur d'un cabinet pénaliste peut décrire des faits pénaux dans son
message, soit des données relatives aux infractions (article 10 du RGPD), voire des données de catégorie
particulière (article 9). Deux services exclusivement européens l'interdisent dans leurs conditions.

Prix relevés sur les pages officielles des fournisseurs les 20 et 21 décembre 2026. La TVA n'est mentionnée
que lorsque la page la précise.

### Formulaire de contact

| Option | Coût | Lieu des données | Remarques |
| --- | --- | --- | --- |
| A. Pas de formulaire : téléphone et adresses électroniques des deux bureaux (état actuel de la reconstruction) | 0 | Aucune donnée sur le site ; les messages arrivent dans la messagerie du cabinet | Rien à maintenir. |
| B. Form.taxi (Autriche), retenu | Gratuit jusqu'à 40 envois par mois, usage commercial admis ; Standard 15,00 EUR par mois ou 144,00 EUR par an, TVA belge comprise | Hébergement à Dresde (Allemagne), e-mails par Mailjet dans l'Union ; aucun transfert hors Union selon sa politique de confidentialité, son accord de traitement l'admet toutefois aux conditions des articles 44 et suivants du RGPD ; conservation 30, 90 ou 365 jours | Formulaire HTML simple, sans script. L'accord de traitement exclut les données de l'article 9 et ne dit rien des données pénales (voir plus haut). |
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
| A. Zeeg (Berlin), retenu | Starter gratuit, deux pages de réservation (une par bureau) ; Professional 12 EUR par utilisateur et par mois, 10 EUR payé à l'année, hors TVA | Centres de données de Telekom en Allemagne, copie de secours aux Pays-Bas ; e-mails par Brevo (Berlin) ; pages servies par Cloudflare (États-Unis) | Lien d'annulation dans l'e-mail. Accord de traitement automatique. Zeeg propose aux professions tenues au secret un accord complémentaire, rédigé pour le secret professionnel allemand ; son adaptation au droit belge ou français n'est pas documentée. |
| B. meetergo (Allemagne) | Gratuit pour 3 types de rendez-vous ; Light 12,90 EUR par personne et par mois payé à l'année, hors TVA | Serveurs Hetzner à Nuremberg | Annulation par lien, sans compte. |
| C. Zoho Bookings (Zoho Corporation B.V., Pays-Bas) | Basic 8 EUR par utilisateur et par mois, 6 EUR payé à l'année, plus TVA ; l'offre gratuite n'a qu'un type de rendez-vous | Centre de données européen : Amsterdam, secours à Dublin | Accord de traitement sur demande par e-mail. |
| D. Microsoft Bookings | Inclus dans plusieurs offres Microsoft 365 (prix non relevés) | Exchange Online, dans la zone Union européenne ou France | À privilégier si le cabinet utilise déjà Microsoft 365. |
| E. Pages de réservation de Google Agenda | Google Workspace Business Standard : 13,60 EUR par utilisateur et par mois à l'année, 16,20 EUR sans engagement | Région de données Union européenne possible à partir de cette offre | À privilégier si le cabinet utilise déjà Google Workspace. |
| F. Cal.com | Hébergement européen seulement avec l'offre Organizations : 28 USD par utilisateur et par mois payé à l'année | États-Unis pour les offres gratuite et Teams | |

Écartés parce que les données sont hors d'Europe : Calendly, TidyCal, YouCanBookMe (États-Unis) et
SimplyBook.me (centres au Canada, en France et à Singapour, sans choix avant l'offre Enterprise).

### Recommandation faite avant votre choix

- Rendez-vous : Zeeg, offre gratuite, avec une page par bureau, ouverte par un simple lien depuis la page
  actuelle de rendez-vous, sans script tiers sur le site. Si le cabinet utilise déjà Microsoft 365 ou
  Google Workspace, leur outil de réservation garde les données chez un fournisseur déjà sous contrat : il
  passe alors avant Zeeg.
- Contact : Form.taxi Standard avec une conservation de 30 jours, si ses conditions admettent les données
  pénales ; sinon l'option C si le site est hébergé chez Vercel Pro, ou l'option A.

Le 21 décembre, vous avez retenu Zeeg pour les rendez-vous et Form.taxi pour le contact. La condition posée
pour Form.taxi n'est remplie qu'en partie : ses conditions ne disent rien des données pénales, et son
accord de traitement exclut celles de l'article 9 (plus haut). Vous avez retenu son offre gratuite
(question 22). La recommandation pour les rendez-vous plaçait l'outil de réservation de Google avant Zeeg
si le cabinet utilise Google Workspace, ce que sa messagerie, servie par Google, laisse penser.

Avant la bascule, il reste à exporter de Base44 les rendez-vous à venir, à vérifier qu'ils figurent dans
l'agenda Google relié à Zeeg et sinon à les y inscrire, pour que Zeeg ne propose pas ces plages à d'autres,
et à prévenir les personnes qui ont réservé sur desaeger.be : leurs liens d'annulation
(`https://desaeger.be/RendezVous?cancel=…` ou `https://desaeger.be/rendez-vous?cancel=…`, selon l'adresse
par laquelle la page a été ouverte) n'annuleront plus rien. Chaque lien reprend l'adresse de la page où la
réservation a été faite : les liens obtenus sur desaeger.fr y renvoient et continuent de fonctionner tant
que desaeger.fr reste sur Base44 (question 23). Si l'export ne permet pas de distinguer les deux sites, il
faut prévenir toutes les personnes qui ont un rendez-vous à venir.

## 9. Formulations écartées

La phrase sur le « taux de succès exceptionnel » et les mots « spécialisé en droit pénal » ne figurent dans
aucune page ni aucun fichier produit, en français, néerlandais et anglais. Le contrôle de construction échoue
si l'une de ces formulations réapparaît. Vos textes de remplacement, approuvés le 21 décembre, sont en place :

- première phrase de la description et du texte d'accueil : « Cabinet d'avocats en droit pénal à Liège et à
  Paris. », « Advocatenkantoor voor strafrecht in Luik en Parijs. », « Law firm practising criminal law in
  Liège and Paris. » (en ligne : « Cabinet d'avocats spécialisé en droit pénal à Liège et à Paris. » et ses
  traductions) ;
- texte de la carte « Expertise reconnue » : « Des années d'expérience en droit pénal, devant les
  juridictions belges et françaises. », « Jarenlange ervaring in het strafrecht, voor de Belgische en Franse
  rechtscolleges. », « Years of experience in criminal law, before Belgian and French courts. » (en ligne :
  « Des années d'expérience en droit pénal avec un taux de succès exceptionnel. » et ses traductions) ;
- description du cabinet dans les données structurées : « Cabinet d'avocats en droit pénal à Liège et à
  Paris / Advocatenkantoor voor strafrecht te Luik en Parijs. ».

La description de chaque page d'accueil sert aussi aux aperçus de partage (Open Graph et Twitter).

## 10. Limites respectées et version de test

- Tout le travail est sur la branche `claude/wonderful-cerf-m4eto2`. Aucune demande de fusion n'a été ouverte.
- Base44 n'a été que lu : pages publiques et API de lecture. Le domaine desaeger.be est toujours servi par
  Base44 (vérifié le 21 décembre à 20 h 37 UTC). Aucun compte Form.taxi ou Zeeg n'a été créé et rien ne leur
  a été envoyé.
- Toute construction autre que celle de production est fermée aux moteurs de recherche par trois moyens :
  `noindex, nofollow` sur chaque page, `robots.txt` qui interdit tout, et l'en-tête `X-Robots-Tag` envoyé par
  l'hébergeur sur tout autre domaine que desaeger.be.
- Le dépôt `wds-art77/desaeger` est relié à un projet Vercel nommé « desaeger ». L'envoi du premier
  instantané, le 21 décembre à 00 h 20 UTC, y a déclenché un déploiement automatique, servi à l'adresse
  https://desaeger.vercel.app. Cette version est publique mais fermée aux moteurs par les trois moyens
  ci-dessus (vérifié). Je n'avais pas vérifié ce lien avec Vercel avant l'envoi. Chaque envoi sur cette
  branche met cette adresse à jour, y compris l'envoi de cette version.
- Le jour de la bascule, l'étape D7 de la section 15 ouvre aux moteurs la construction de production. Cette
  adresse de test sert alors les mêmes pages, et seul l'en-tête `X-Robots-Tag` la ferme encore aux moteurs.
- La politique de vie privée de cette version de test présente déjà Vercel comme lié par un contrat de
  sous-traitance, ce qui n'est vrai qu'avec l'offre Pro (section 15, D1). desaeger.be garde jusqu'à la
  bascule la politique de Base44.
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
| Recherche sur Form.taxi, Zeeg, Vercel et GoDaddy, chaque affirmation contre-vérifiée sur les pages officielles | Zeeg : 86 sur 86 confirmées ; Form.taxi : 76 sur 76 ; Vercel et GoDaddy : 90 sur 91, l'affirmation réfutée est écartée |
| Formulaires reliés à des adresses d'essai, dans une copie de travail (rien n'est envoyé aux services) | construction réussie ; dans le navigateur, à 390 et 1440 pixels et en trois langues, la confirmation s'affiche sous la barre du menu, reçoit le focus du clavier et porte son texte comme nom ; sans l'ancre, elle reste cachée ; message limité à 9 000 caractères |
| Validation HTML des pages de contact, de rendez-vous et de vie privée, en trois langues, sans et avec adresses | aucun message |
| Politique de vie privée dans les deux états | sans adresses, aucun passage sur Form.taxi, Zeeg, Google ou Cloudflare ; avec adresses, tous ces passages, en trois langues |
| Adresses de service refusées par la construction | même page pour les deux bureaux, lien Zeeg à usage unique, adresse Form.taxi sans `/s/`, adresse `http`, adresse avec paramètres : arrêt avec un message clair dans les 5 cas |
| Page d'accueil et page de rendez-vous après l'insertion des nouveaux textes, comparées aux captures du site en ligne (trois langues, téléphone et ordinateur) | 12 comparaisons : même hauteur de page dans les 12 ; écarts limités aux textes changés et au marquage du menu |
| Seconde revue indépendante (textes, droit des données, documentation, comportement), chaque remarque contre-vérifiée | 40 remarques : 38 confirmées, 1 réfutée, 1 incertaine ; 4 points ajoutés par les contre-vérificateurs ; tout est corrigé (section 12) |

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
- Reste : dans le formulaire de rendez-vous désactivé, affiché tant que les adresses Zeeg ne sont pas
  inscrites, l'étiquette « Bureau » ne désigne aucun champ et les boutons Liège et Paris ne sont pas
  groupés, comme sur le site actuel. La carte qui le remplace ensuite groupe ses deux boutons sous leur
  titre.

Laissé à votre décision : le contraste de plusieurs petits textes gris (question 20), les déploiements
automatiques de la version de test (question 18) et le caractère public du dépôt (question 19).

Réfuté ou incertain : l'en-tête `X-Robots-Tag` s'applique bien à tous les domaines autres que desaeger.be,
`www` compris ; les 4 redirections des fiches archivées en néerlandais et en anglais, jugées non
nécessaires, sont gardées parce qu'elles ne coûtent rien. Reste incertain l'affichage de la liste des
fichiers de `/_astro` et `/images` sur Vercel, qui dépend d'un réglage du projet : à vérifier (section 15).

Notes :

- `npm audit` signale 4 avis de gravité modérée dans `css-what`, que l'outil `svgo` utilise lors de la
  construction pour les fichiers SVG importés. Le site n'en importe aucun et rien de cela n'atteint les
  pages. Le correctif proposé par npm est une ancienne version d'Astro. Vérifié à nouveau le 21 décembre au
  soir : Astro 7.5.2 reste la dernière version et l'avis demeure ; à revoir avant la bascule.
- Le fichier `logo.png`, repris tel quel du site actuel et utilisé pour les aperçus de partage, porte dans
  ses métadonnées la mention « Made with Google AI » et la marque d'une image produite par un outil d'IA.
- Les constructions faites pendant ce travail, avant cette correction, ont pu envoyer à Astro des
  statistiques anonymes d'utilisation : versions, système, empreinte anonyme du projet, sans contenu de page.

### Seconde revue : formulaires, politique de vie privée, textes et bascule

Une seconde revue a examiné le 21 décembre au soir le branchement des formulaires, la politique de vie
privée, les textes que j'ai écrits et la procédure de bascule, sous quatre angles : textes, droit des
données, documentation et comportement. Chaque remarque a été contre-vérifiée par un second relecteur, sur
les pages officielles des services et sur des constructions d'essai. Sur 40 remarques, 38 ont été
confirmées, 1 réfutée et 1 est restée incertaine ; les contre-vérificateurs ont ajouté 4 points.

Corrigé :

- La politique décrivait Form.taxi et Zeeg alors que le site ne les utilise pas encore, avec des réglages
  (conservation de 30 jours, accords de traitement) qui n'existent qu'une fois les comptes créés. Les
  passages propres à un service n'apparaissent désormais qu'une fois son adresse inscrite, et la section 15
  fait faire ces réglages avant l'envoi des adresses.
- Les fondements du traitement (point 4) sont réécrits : le texte actuel invoquait un consentement que le
  site ne demande pas et une mission d'intérêt public qu'aucun texte ne prévoit ici (question 5).
- La phrase sur les infractions pénales énonce désormais l'obligation du cabinet : usage limité à la demande
  et à la défense, secret professionnel. C'est la remarque restée incertaine : la contre-vérification
  jugeait l'ancienne phrase exacte elle aussi. La nouvelle est à relire (question 5).
- Cloudflare figurait parmi les prestataires liés au cabinet par un contrat, alors que l'accord de
  traitement de Zeeg ne le cite pas. Il est sorti de cette liste et décrit à part, sans lui prêter un rôle
  qu'aucun document de Zeeg n'indique.
- La messagerie et l'agenda du cabinet, fournis par Google, qui reçoivent les demandes et les rendez-vous,
  sont nommés. Le lieu où Google conserve ces données reste à préciser (question 5).
- Le point 8 dit que Zeeg traite les données du rendez-vous pour le cabinet et que sa propre politique vaut
  pour le reste. La conservation des rendez-vous dit « nécessaires », comme en néerlandais et en anglais. La
  politique indique où demander une copie des clauses contractuelles types de Vercel.
- La ligne sous le message vise tout le formulaire, les données d'autres personnes et les catégories
  précises de l'article 9 ; le champ « Type d'affaire » y renvoie aussi. Sur les pages néerlandaise et
  anglaise, la ligne de la page de rendez-vous nomme aussi la langue de l'e-mail de confirmation.
- Après l'envoi, la confirmation reçoit le focus du clavier et porte son texte comme nom : un lecteur
  d'écran n'annonce pas une alerte présente dès le chargement de la page. Elle reste cachée si la feuille de
  style ne se charge pas. Le message est limité à 9 000 caractères.
- La construction refuse aussi une adresse Form.taxi qui n'est pas celle d'un formulaire, un lien Zeeg à
  usage unique et la même page pour les deux bureaux. L'objet de l'e-mail prend le domaine du site, ce qui
  servira à desaeger.fr.
- Rapport et README : lieu des données de Zeeg (copie de secours aux Pays-Bas, Cloudflare) ; transferts que
  l'accord de Form.taxi admet ; e-mails envoyés seulement pour les demandes non classées indésirables ;
  garantie due par le client selon la clause 7 de Form.taxi ; votre choix du 21 décembre décrit sans
  l'étendre ; « service en ligne » au lieu de « service public » ; fermeture d'un seul bureau dans Zeeg ;
  ordre de la bascule, l'indexation étant ouverte et vérifiée avant le changement des adresses ;
  desaeger.fr (question 23) ; rendez-vous de Base44 à retrouver dans l'agenda et nouveau contrôle 48 heures
  après la bascule ; questions 16, 18 et 19 précisées.
- Points ajoutés par les contre-vérificateurs : l'agenda Google dans la politique ; la question de
  consentement de Zeeg à désactiver, remplacée par une phrase qui renvoie à la politique du cabinet (B4) ;
  la vérification des adresses e-mail de Form.taxi à contrôler (A6) ; desaeger.fr dans les étapes D6, E1
  et F, pour le cas d'une redirection. Ces passages ont été retirés quand vous avez écarté la redirection
  (question 23).

Réfuté : la remarque selon laquelle « cadre de protection des données entre l'Union européenne et les
États-Unis » désignerait mal le Data Privacy Framework. La reformulation, sans inconvénient, est gardée.

Reste à essayer avec un lecteur d'écran (NVDA ou VoiceOver) la lecture de la confirmation : Chromium lui
donne son nom, mais je ne peux pas essayer ces logiciels ici.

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

12. Les formulations écartées sont remplacées par vos textes (section 9). Les pages gardent la hauteur des
    pages en ligne ; sur ordinateur, en français et en néerlandais, le texte de la carte « Expertise
    reconnue » occupe deux lignes au lieu d'une.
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
29. Formulaires. Le formulaire de contact envoie ses données à Form.taxi ; après l'envoi, le visiteur revient
    sur la page de contact, où s'affiche la confirmation du site actuel, qui reçoit le focus du clavier.
    L'objet de l'e-mail nomme le site et la langue de la page ; le message est limité à 9 000 caractères.
    Une ligne nouvelle, sous le message, demande de n'écrire dans le formulaire aucune donnée sensible. Sur
    la page de rendez-vous, la carte du formulaire propose deux boutons, Liège et Paris, qui ouvrent la page
    de réservation Zeeg du bureau, et une ligne qui explique la suite ; la liste des jours et des heures, les
    champs et le bouton de confirmation ne sont plus sur la page. En ligne, la liste propose les jours
    ouvrables à partir du lendemain, jours fériés compris, et la confirmation s'affiche sur la page. Le texte
    d'introduction dit que la confirmation et le lien d'annulation arrivent par e-mail ; en ligne, qu'ils
    s'affichent dès la réservation. Tant que les adresses des deux services ne sont pas inscrites,
    les deux formulaires gardent leur aspect avec les champs désactivés et un avis dont les numéros et
    adresses sont des liens.

Fichiers pour les moteurs

30. `sitemap.xml` compte 972 entrées au lieu de 324 : les adresses néerlandaises et anglaises s'ajoutent. Un
    thème de dossier sans fiche publiée n'y figurerait pas ; aujourd'hui, les seize en ont.
31. `robots.txt` nomme `/sitemap.xml` au lieu de `/functions/sitemap`. Les versions de test interdisent tout.
32. `llms.txt` a un lien de plan corrigé et une section « Autres langues ». Sa mention de la prise de
    rendez-vous en ligne et du formulaire de contact redevient exacte dès que les adresses des deux services
    sont inscrites.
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

Politique de vie privée

39. Mise à jour en français, néerlandais et anglais. En ligne : « mars 2026 », des « sous-traitants
    techniques » sans nom et un site qui « peut utiliser des cookies techniques ». Désormais :
    - date de décembre 2026 ;
    - « données techniques de connexion, dont l'adresse IP » au lieu de « données de navigation (cookies,
      adresse IP) » ;
    - une phrase nouvelle : les informations relatives à la demande peuvent concerner des infractions
      pénales, le cabinet ne les utilise que pour l'examiner et défendre la personne, et il est tenu au
      secret professionnel à leur égard ;
    - la finalité « assurer le fonctionnement et la sécurité du site » au lieu de « améliorer le
      fonctionnement du site » ;
    - les fondements du traitement : mesures précontractuelles ou contrat, obligations légales et intérêt
      légitime, au lieu du consentement, d'une mission d'intérêt public et de l'intérêt légitime ;
    - les prestataires nommés, avec le lieu des données : Vercel, avec le fondement du transfert vers les
      États-Unis et l'adresse où demander une copie des clauses, et ce que Vercel traite pour son propre
      compte ; Form.taxi et Zeeg ; la messagerie et l'agenda du cabinet, fournis par Google ; Cloudflare, par
      lequel Zeeg fait passer ses pages selon sa politique de confidentialité ;
    - la durée de conservation des demandes (30 jours chez Form.taxi) et des rendez-vous (dans le compte
      Zeeg jusqu'à leur suppression par le cabinet) ;
    - les cookies : le site n'en dépose aucun ; sur les pages de réservation, Zeeg traite les données du
      rendez-vous pour le cabinet, et sa propre politique s'applique au reste.

    Les passages sur Form.taxi, Zeeg, Google et Cloudflare n'apparaissent qu'une fois les adresses du service
    concerné inscrites.

## 14. Questions ouvertes

1. Textes de remplacement : réglée le 21 décembre. Les textes proposés, que vous avez approuvés, sont en
   place en français, néerlandais et anglais (section 9).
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
5. Politique de vie privée : le texte mis à jour (différence 39) est à relire, en particulier deux passages
   rédigés par moi.
   - La phrase sur les infractions pénales et le secret professionnel.
   - Les fondements du traitement (point 4). Le texte actuel invoque le consentement, que le site ne
     demande pas, et une mission d'intérêt public, fondement réservé aux missions prévues par le droit de
     l'Union ou d'un État membre (article 6, paragraphe 3, du RGPD), sans en citer aucune ; il ne cite ni
     les mesures précontractuelles ni le contrat, sur lesquels repose une demande de consultation. Je l'ai
     réécrit en conséquence.

   Zeeg ne supprime de lui-même ni les rendez-vous ni les contacts : quelle durée de conservation fixer et
   annoncer, par exemple trois mois après la date du rendez-vous ? La politique dit que le cabinet reçoit
   les messages des deux services dans sa messagerie, fournie par Google : la messagerie et l'agenda relié à
   Zeeg devraient être couverts par un accord de traitement avec Google (celui de Google Workspace), dont je
   ne sais pas s'il est accepté. Où Google conserve-t-il les e-mails et l'agenda du cabinet, et sur quel
   fondement repose un éventuel transfert hors de l'Union ? La politique devra l'indiquer ; je complète ces
   passages dès votre réponse. Les conditions d'utilisation ne parlent ni de l'hébergeur ni des
   formulaires et restent inchangées.
6. Formulaires : réglée le 21 décembre, Form.taxi pour le contact et Zeeg pour les rendez-vous.
7. Rendez-vous déjà pris sur Base44 : qui les exporte, vérifie qu'ils figurent dans l'agenda relié à Zeeg
   (sinon les y inscrit) et prévient les personnes avant la bascule ?
8. Jours fériés et fermetures : à régler dans Zeeg (section 15, B6). Le site actuel proposait le 25 décembre
   et le 1er janvier.
9. Quelle boîte reçoit les demandes du formulaire de contact (info@desaeger.be, info@desaeger.fr) ? À régler
   dans Form.taxi. Pour les rendez-vous, Zeeg envoie lui-même au visiteur la confirmation avec le lien
   d'annulation.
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
    avec un outil d'édition à choisir ? Le script d'import lit les fiches par l'adresse desaeger.be : il
    cesse de fonctionner au changement des enregistrements chez GoDaddy (section 15, E4). Tant que
    desaeger.fr reste sur Base44, la même lecture répond par desaeger.fr (vérifié le 21 décembre) : il
    suffirait de remplacer desaeger.be par desaeger.fr à la ligne 18 de `scripts/import-base44.mjs`.
17. Hébergement : l'offre Pro de Vercel (20 USD par mois hors TVA) est nécessaire pour un site de cabinet
    (section 15, D1). La politique de vie privée nomme désormais Vercel comme prestataire lié par un contrat
    de sous-traitance, avec le fondement du transfert vers les États-Unis : elle n'est exacte qu'avec l'offre
    Pro, la seule dont l'accord de traitement couvre ce site. Pour que je puisse lire et faire les réglages
    du projet, il faut reconnecter le connecteur Vercel.
18. La version de test https://desaeger.vercel.app est publique, fermée aux moteurs, et chaque envoi sur la
    branche la met à jour sans autre accord. Après la bascule, cette adresse servira les mêmes pages que
    desaeger.be, fermées aux moteurs par l'en-tête, et dont l'adresse canonique désigne déjà desaeger.be.
    Vercel demande de faire de desaeger.be l'adresse préférée : par une redirection, qu'une règle de
    `vercel.json` peut faire, ou par des adresses canoniques absolues, que les pages ont déjà. Couper
    les déploiements automatiques figerait aussi desaeger.be, servi par le même déploiement. À garder ainsi,
    ou à rediriger après la bascule ?
19. Le dépôt `wds-art77/desaeger` est public. Il contient l'export complet de Base44, statuts internes des
    fiches et textes des fiches retirées compris, déjà lisible sans connexion par l'API actuelle. Le premier
    envoi contient aussi les données de l'appareil photo du portrait, retirées depuis ; les effacer de
    l'historique demande de le réécrire. Avec un dépôt privé, l'offre Pro de Vercel ne déploie un envoi que
    si son auteur est membre de l'équipe : mes envois, dont l'auteur est le compte GitHub « claude », ne
    seraient déployés que si ce compte, relié à un compte Vercel, était admis dans l'équipe, ce qui ajoute
    une place payante (20 USD par mois) ; sans compte Vercel relié, ils ne seraient pas déployés du tout. À
    garder public ou à rendre privé ?
20. Contraste : plusieurs petits textes gris (temps de lecture et thèmes des cartes de fiches, « Retour aux
    ressources », nombre de fiches sur fond bleu, chiffre de la page 404) sont sous le seuil de contraste
    WCAG AA, exactement comme en ligne. Faut-il les foncer légèrement (gris `slate-500` au lieu de
    `slate-400`), ce qui change un peu l'aspect ?
21. Texte d'introduction de la page de rendez-vous : réglée le 21 décembre pour le texte français, qui dit
    désormais « Choisissez un créneau disponible. La confirmation et le lien d'annulation vous parviennent
    par e-mail dès la réservation. » Les versions néerlandaise et anglaise, rédigées par moi et déjà en
    place, sont à relire : « Kies een beschikbaar tijdslot. U ontvangt de bevestiging en de annulatielink
    per e-mail meteen na de boeking. » et « Choose an available slot. The confirmation and cancellation
    link are sent to you by email as soon as you book. » Le formulaire
    désactivé, affiché tant que les adresses Zeeg manquent, garde sous ses champs la ligne du site actuel
    selon laquelle le lien d'annulation s'affiche après la réservation.
22. Form.taxi : réglée le 21 décembre, offre gratuite (40 demandes par mois, archive visible 30 jours). Si
    les demandes approchent 40 dans un mois, passer à l'offre Standard (15,00 EUR par mois TVA comprise) :
    au-delà de 40, les demandes sont gardées, mais leur contenu n'est visible qu'après ce passage, et la
    page des offres de Form.taxi ne dit pas si les e-mails de notification partent encore. Avec la
    conservation de 30 jours (section 15, A4), ces demandes sont effacées, comme les autres, 30 jours après
    leur arrivée : pour en lire le contenu, le passage à Standard doit se faire dans ce délai. Les demandes
    classées indésirables ne comptent pas.
23. desaeger.fr : réglée le 21 décembre. desaeger.fr et www.desaeger.fr pointent vers la même application
    Base44 que desaeger.be (vérifié le 21 décembre : mêmes enregistrements, même application servie). Ils
    y restent pour l'instant ; le travail sur desaeger.fr viendra une fois desaeger.be terminé. Après la
    bascule de desaeger.be :
    - l'application Base44 doit rester en service ;
    - desaeger.fr continue d'afficher l'ancien site, avec les formulations écartées ;
    - les demandes de contact et les rendez-vous pris sur desaeger.fr arrivent dans Base44, pas chez
      Form.taxi ni chez Zeeg : il faut les y relever ;
    - les liens d'annulation obtenus sur desaeger.fr continuent de fonctionner ; les annulations faites par
      ces liens arrivent elles aussi dans Base44 : il faut les y relever et retirer de l'agenda Google relié
      à Zeeg les rendez-vous annulés qui y figurent (section 15, F) ;
    - les deux outils de rendez-vous fonctionnent séparément : un même créneau peut être réservé sur
      desaeger.fr et sur desaeger.be, sauf si chacun tient compte de l'agenda où l'autre inscrit ses
      rendez-vous, ce que je n'ai pas pu vérifier pour Base44.

## 15. Mise en place des formulaires et bascule

Chaque étape touche un compte ou un service en ligne : vous la faites, ou je la fais après votre accord
explicite. L'ordre compte : la politique de vie privée décrit les réglages des étapes A et B dès que les
adresses des services sont inscrites, et l'étape C ne vient qu'après eux. Le connecteur Vercel de cette
session refuse son jeton ; pour que je fasse les étapes Vercel, il faut le reconnecter dans les
connecteurs de claude.ai, puis ouvrir une nouvelle session. Je n'ai accès ni à
GoDaddy, ni à Form.taxi, ni à Zeeg.

### A. Form.taxi (vous)

1. Créer le compte sur form.taxi avec l'offre gratuite, votre choix (40 envois par mois, archive visible
   30 jours).
2. Créer un formulaire, un seul pour les trois langues.
3. Destinataires des e-mails : info@desaeger.be et, si vous le voulez, info@desaeger.fr. Chaque adresse doit
   être activée une fois, par le lien que Form.taxi y envoie.
4. Privacy, Data Retention : 30 jours, comme l'annonce la politique de vie privée.
5. Privacy, Create contract : créer l'accord de traitement et en garder une copie. La politique de vie
   privée annonce un contrat de sous-traitance.
6. Setup, Spam Shield : activer le champ piège (honeypot) sous le nom `_gotcha`. Vérifier que la
   vérification des adresses e-mail (Email address validation) est désactivée, et la désactiver sinon : elle
   classe en indésirable, sans aucun e-mail, la demande d'un visiteur qui a mal tapé son adresse. Si vous
   activez le filtre par domaine, faites-le après la bascule, avec `desaeger.be` et `www.desaeger.be` (et
   `desaeger.vercel.app` pour un essai sur la version de test).
7. Une fois les étapes 3 à 6 faites, m'envoyer l'adresse du formulaire, de la forme
   `https://form.taxi/s/...`.
8. Ouvrir de temps en temps le dossier Spam du tableau de bord : un envoi classé indésirable ne donne lieu à
   aucun e-mail et est effacé après un mois. Garder un œil sur le nombre d'envois du mois. Au-delà de 40,
   l'offre gratuite garde les envois sans en montrer le contenu, et le réglage de l'étape 4 les efface 30
   jours après leur arrivée ; pour les lire, passer à Standard dans ce délai (question 22).

### B. Zeeg (vous)

1. S'inscrire par le lien de l'offre gratuite, https://app.zeeg.me/en/signup?plan=free, qui évite l'essai
   de 14 jours. À la fin d'un essai, Zeeg met en pause toute page au-delà de deux, en gardant les plus
   anciennes, et une page en pause répond « page introuvable ».
2. Choisir dès le début l'identifiant du compte, première partie de l'adresse `zeeg.me/<identifiant>/<page>` :
   le changer plus tard casse toutes les adresses.
3. Supprimer la page d'exemple créée à l'inscription, ou en faire la page de Liège, puis créer la page de
   Paris : deux pages en tout.
4. Pour chaque page : lieu « en personne » avec l'adresse du bureau, langue française, fuseau horaire
   verrouillé, heures d'ouverture du bureau, durée du rendez-vous. Questions : téléphone, type d'affaire et
   notes (une question « informations complémentaires » existe déjà). Désactiver la question de consentement
   que Zeeg ajoute par défaut : la politique de vie privée ne fonde pas le traitement sur le consentement,
   et un consentement exigé pour réserver ne serait pas libre. Écrire à la place dans la description de
   chaque page : « Le cabinet de Saeger traite les données de ce rendez-vous selon sa politique de
   confidentialité : https://desaeger.be/vie-privee. » Les liens légaux de Zeeg ne peuvent pas désigner la
   politique du cabinet. Garder l'envoi de la confirmation par e-mail : la page de rendez-vous l'annonce.
5. Relier l'agenda Google Workspace du cabinet (un agenda sur l'offre gratuite). Chaque page peut inscrire
   ses rendez-vous dans un agenda choisi de ce compte.
6. Jours fériés : remplacer le calendrier des États-Unis affiché par défaut par celui de la Belgique, et de la
   France si vous le voulez ; ils ferment les deux pages. Les jours fériés d'un agenda Google ne bloquent
   rien. Une absence (out of office) ferme aussi les deux pages. Pour fermer un seul bureau un jour donné,
   ajouter une exception de date dans les heures de sa page (Custom hours).
7. Paramètres de l'espace, Compliance, Legal links : activer « Show my imprint » et indiquer
   https://desaeger.be/conditions-utilisation, dont le point 2 nomme l'éditeur du site.
8. Une fois les étapes 4 à 7 faites, m'envoyer les adresses des deux pages et ne plus les changer : une
   adresse modifiée cesse de fonctionner, sans redirection.
9. Se connecter au moins une fois tous les trois mois s'il n'y a eu aucun rendez-vous : un compte gratuit
   inactif est suspendu, puis supprimé un mois plus tard.
10. Si vous le souhaitez, demander à Zeeg si son accord de confidentialité pour les professions tenues au
    secret vaut pour un avocat belge et français.

### C. Moi, une fois les trois adresses reçues

1. Les inscrire dans `src/config/site.ts`, reconstruire, vérifier les pages et envoyer sur la branche, ce qui
   met à jour la version de test. La politique de vie privée nomme alors Form.taxi, Zeeg, la messagerie et
   l'agenda fournis par Google, et Cloudflare.
2. Avec votre accord, envoyer une demande d'essai au formulaire pour vérifier l'e-mail reçu et l'adresse de
   retour. Avant la bascule, ce retour mène au site actuel, à l'adresse desaeger.be.

### D. Vercel (vous, ou moi après reconnexion du connecteur)

1. Passer l'équipe à l'offre Pro, 20 USD par mois hors TVA. Les conditions de Vercel réservent l'offre
   gratuite Hobby à un usage personnel et non commercial et permettent de retirer un déploiement Hobby sans
   préavis ; son accord de traitement des données ne couvre que les offres Pro et Enterprise ; sur Hobby, le
   contenu peut servir à entraîner des modèles d'IA, ce que l'offre Pro payante n'active pas par défaut.
   Jusqu'au 3 janvier 2027, Vercel propose aussi un « Holiday Bundle » (10 USD le premier mois, puis 25 USD
   par mois, avec un abonnement d'IA en plus) ; l'offre Pro seule reste à 20 USD par mois. La politique de
   vie privée, qui présente Vercel comme lié par un contrat de sous-traitance, n'est exacte qu'avec Pro.
2. Settings, Advanced : vérifier que Directory Listing est désactivé.
3. Le jour de la bascule, juste avant l'étape E4 : Settings, Environment Variables, `SITE_INDEXING` =
   `open`, de type Config, pour l'environnement Production seulement. Pas avant : la version de test
   serait alors ouverte aux moteurs par ses pages, et fermée par le seul en-tête.
4. Settings, Environments, Production, Branch Tracking : la branche de production est aujourd'hui
   `claude/wonderful-cerf-m4eto2`. Une fois l'indexation ouverte, chaque envoi sur cette branche part en
   ligne. On peut la garder, ou passer à une branche `main` que je crée et alimente avec votre accord.
5. Settings, Domains, Add Existing : `desaeger.be`, puis `www.desaeger.be`, réglé sur « Redirect to »
   `desaeger.be` avec le code 308, à choisir expressément. `desaeger.be` doit rester le domaine principal,
   sinon toutes les pages seraient fermées aux moteurs. Noter la valeur A et la cible CNAME que Vercel
   affiche pour ce projet : elles lui sont propres.
6. Pour éviter toute coupure du HTTPS, faire émettre le certificat avant de toucher aux adresses : dans la
   page Domains de l'équipe, ouvrir desaeger.be, Certificates, « Pre-generate SSL Certificates », ajouter
   chez GoDaddy les enregistrements TXT `_acme-challenge` qu'il affiche (ce sont de nouveaux noms : le SPF et
   les vérifications Google ne bougent pas), puis Verify. Cette option n'existe que tant qu'aucun certificat
   n'a été émis pour le domaine.
7. Juste après l'étape 3, redéployer la dernière version de production (Deployments, Redeploy) pour que
   `SITE_INDEXING` s'applique, puis vérifier, toujours avant l'étape E4, que
   `curl -s https://desaeger.vercel.app/about` contient `index, follow`. Si le certificat a été préparé
   (étape 6), `curl -sI --resolve desaeger.be:443:<valeur A de Vercel> https://desaeger.be/about` doit
   répondre 200 sans en-tête `x-robots-tag`.

### E. GoDaddy (vous), le jour de la bascule

1. La veille, ramener la durée de vie (TTL) de l'enregistrement `www` à 600 secondes, le minimum de GoDaddy
   (aujourd'hui 1800) ; celle de `@` est déjà de 600.
2. Vérifier qu'aucun transfert de domaine (Forwarding) n'est actif et que le domaine n'est pas derrière le
   pare-feu Website Security de GoDaddy : l'un et l'autre verrouillent les enregistrements. Le transfert se
   supprime dans l'onglet Forwarding ; le pare-feu, seulement par le support de GoDaddy.
3. Vérifier que l'étape D1 est faite, puis faire les étapes D3 et D7 et leurs vérifications.
4. Domain Portfolio, desaeger.be, DNS : remplacer la valeur de l'enregistrement A `@` (aujourd'hui
   216.24.57.1) par celle de Vercel, en veillant à ce qu'il n'en garde aucune autre, et la cible du CNAME
   `www` (aujourd'hui base44.onrender.com) par celle de Vercel. Ne rien toucher d'autre : les
   enregistrements MX de Google, le SPF et les vérifications Google restent tels quels. Si la protection du
   domaine est active, GoDaddy demande un code. Ne rien changer pour desaeger.fr, qui reste sur Base44
   (question 23).
5. Le changement prend en général effet en moins d'une heure, au plus en 48 heures. Sans l'étape D6, le
   certificat HTTPS est délivré automatiquement par Vercel dès que les adresses pointent vers lui, en général
   en quelques minutes ; aucun enregistrement CAA ne l'en empêche.

### F. Avant et après

Avant :

- Exporter de Base44 les rendez-vous à venir, vérifier qu'ils figurent dans l'agenda Google relié à Zeeg et
  sinon les y inscrire, puis prévenir les personnes qui ont réservé sur desaeger.be, ou toutes si l'export
  ne permet pas de les distinguer : leurs liens d'annulation ne fonctionneront plus. Ceux des rendez-vous
  pris sur desaeger.fr continuent de fonctionner (question 23).
- Relancer l'import si des fiches ont changé sur Base44, puis `npm run check`. Après l'étape E4, l'import
  ne fonctionne plus par desaeger.be (question 16).

Après :

- Je vérifie que desaeger.be et www.desaeger.be sont servis par Vercel avec un certificat valide, que
  `https://desaeger.be/about` n'envoie pas d'en-tête `x-robots-tag` et porte « index, follow », que
  `https://www.desaeger.be/` redirige vers `https://desaeger.be/`, les redirections des anciennes adresses et
  les deux formulaires.
- Vous soumettez `https://desaeger.be/sitemap.xml` dans la Search Console ; la vérification par
  enregistrement TXT reste valable.
- Le site doit être reconstruit après le 1er janvier pour l'année du pied de page (un redéploiement suffit).
- Juste après l'étape E4, puis 48 heures plus tard, revoir dans Base44 les annulations, les demandes et les
  rendez-vous arrivés depuis l'export : vérifier que les nouveaux rendez-vous figurent dans l'agenda Google
  relié à Zeeg et sinon les y inscrire, retirer de cet agenda les rendez-vous annulés, puis prévenir les
  personnes qui ont réservé sur desaeger.be depuis l'export, ou toutes si Base44 ne permet pas de les
  distinguer, que leur lien d'annulation ne fonctionnera plus. L'application Base44 n'est plus utilisée par
  le domaine desaeger.be ; elle doit rester en service tant que desaeger.fr y pointe (question 23), et les
  demandes et rendez-vous pris sur desaeger.fr, comme les annulations faites par leurs liens, continuent d'y
  arriver : à relever régulièrement, en retirant de l'agenda les rendez-vous annulés qui y figurent. Je n'y
  touche pas.
- Relancer `npm audit` de temps en temps et mettre Astro à jour quand une version corrige `css-what`.
