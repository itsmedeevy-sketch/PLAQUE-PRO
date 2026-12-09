# PLAQUE PRO — Audit & plan d'action marketing (version 1)

Date : 9 décembre 2026. Statut : **rien n'a été publié, modifié ni dépensé.**

## 1. État actuel (ce que j'ai réellement pu vérifier)

| Élément | Accès | Constat |
|---|---|---|
| Site plaquepro.netlify.app | ✅ testé en navigateur (mobile 390 px + desktop) | En ligne, FR + AR, 3 offres correctes (283/370/405), WhatsApp OK, aucune erreur console, chargement ≈ 1 s. Indexation autorisée (robots.txt « Allow », sitemap présent, canonical + hreflang). |
| Instagram @plaquepro_maroc | ❌ **inaccessible** depuis mon environnement (connexion bloquée) ; la recherche web ne trouve pas le compte | Je ne peux **rien affirmer** sur la bio, le nom, la photo, les posts, Reels, Stories, Highlights. L'audit Instagram demande votre intervention (§5). |
| Facebook / Meta Business / compte pub | ❌ inaccessible, aucun connecteur Meta dans cette session | À vérifier par vous (checklist §5). |
| Suivi des conversions | ✅ lu dans le code | **Aucun pixel Meta, aucun Google Analytics actif** : aucune variable `NEXT_PUBLIC_META_PIXEL_ID` / `NEXT_PUBLIC_GA_ID` n'est définie en production (aucune requête tierce, pas de bandeau cookies). On ne mesure donc **rien** aujourd'hui. |
| Liens réseaux sociaux sur le site | ✅ | **Aucun lien Instagram/Facebook** sur le site (variables `NEXT_PUBLIC_INSTAGRAM_URL` / `..._FACEBOOK_URL` vides). Le parcours Instagram → site est à sens unique. |

## 2. Problèmes détectés (par gravité)

1. **Zéro mesure** : impossible de piloter des pubs sans pixel/événements. Bloquant pour Meta Ads.
2. **Site sans lien vers Instagram/Facebook** : pas de preuve sociale ni de passerelle. Facile à corriger sans code (variables d'environnement Netlify).
3. **Prix plus élevé que la concurrence visible** : un concurrent (maplaques.ma) affiche 90 DH/plaque, soit **180 DH la paire**, avec livraison/pose selon zone ([source : résultat de recherche](https://maplaques.ma/)), contre 283 DH chez nous. Le message ne peut donc pas être « prix bas » : il doit porter sur **livraison + installation gratuites à Casablanca, vérification du dossier, commande simple WhatsApp**. À confirmer : je n'ai pas pu ouvrir leur site pour vérifier l'offre exacte (matériel, épaisseur, pose).
4. **Contexte réglementaire : informations contradictoires** (correction du 9 décembre 2026). Des médias rapportent un arrêté (26 mars 2026, publié au BO le 3 août 2026) instaurant un modèle unifié avec lettres latines ([Médias24](https://medias24.com/2026/08/10/plaques-dimmatriculation-le-maroc-instaure-un-modele-unique-1738879/), [Le Brief](https://www.lebrief.ma/plaques-dimmatriculation-le-maroc-adopte-un-format-unique-100162626/)). **Le 31 décembre 2026 ne doit pas être présenté comme une date limite générale obligatoire pour remplacer toutes les plaques** : la NARSA indique que ce n'est pas une échéance générale ([Le360](https://fr.le360.ma/societe/non-toutes-les-plaques-dimmatriculation-ne-devront-pas-etre-remplacees-avant-le-31-decembre_CYRDHQY2FZH5FIVOYZGO4UB6RY/), [TelQuel](https://telquel.ma/instant-t/2026/09/07/pas-dobligation-generale-de-changer-toutes-les-plaques-dimmatriculation-avant-le-31-decembre-2026_2005949/)), tandis que d'autres médias évoquent une validité limitée de certaines anciennes plaques jusqu'à cette date, et d'autres un remplacement à la revente. Les informations publiées sont donc contradictoires. **Aucune campagne d'urgence ne doit être basée sur cette affirmation sans confirmation officielle de la NARSA.** Autres points de vigilance : nos illustrations n'ont pas encore la lettre latine / « MA » intégré, et rien ne doit laisser croire que PLAQUE PRO est « agréé » ou « officiel ». Voir `marketing/strategy/03-etude-marche-maroc.md` §0.
5. **Mention « ORIGINAL ALLEMANDE »** sans justificatif fournisseur : risque de publicité trompeuse. Ne l'utiliser en pub qu'avec une preuve (facture fournisseur, fiche produit).
6. **Texte libre sur supports (marques BMW, Mercedes…)** : risque droit des marques et image. Ne jamais montrer de logos de marques ; exemples de contenus avec prénoms.
7. **Aucun délai de fabrication publié** : les clients demanderont. Définir un délai réel avant les pubs (sinon taux de perte en conversation WhatsApp).
8. **Une seule personne sur WhatsApp ?** Les pubs « message WhatsApp » génèrent des pics : prévoir réponse < 10 min en journée, réponses rapides préparées (contenu fourni).

## 3. Modifications recommandées (priorité)

**P0 — avant toute dépense (semaine 1)**
- Créer/valider Business Portfolio, Page Facebook, liaison Instagram, dataset/pixel (§5, §6 du fichier 02).
- Ajouter liens Instagram/Facebook sur le site (variables Netlify, sans code).
- Mettre en place le suivi (pixel + événements) — **modifications de code à valider** (§6 ci-dessous).
- Fixer le délai réel et les réponses WhatsApp types.
- Bio, photo de profil (fichier fourni), Highlights.

**P1 — semaines 2-3** : contenu organique (calendrier 30 j fourni), 6-8 Reels, avis clients dès les premières livraisons.

**P2 — semaine 4** : premier test payant **uniquement si le suivi est validé** et ≥ 9 posts publiés.

## 4. Actions que j'ai déjà faites / peux faire directement

- ✅ Audit du site (mobile/desktop) et du suivi analytique.
- ✅ 6 visuels aux couleurs du site : `visuels/01…06` (accroche livraison, 3 offres, support, 3 étapes, offres en arabe, photo de profil). Format 1080×1350 (feed) et 1080×1080 (profil).
- ✅ Bio, Highlights, calendrier 30 jours, 8 scripts Reels, captions FR/darija, hashtags, structure + textes Meta Ads : fichier `02-contenus-et-pubs.md`.
- ⏳ Sur votre feu vert : modifications du site (liens sociaux, événements Pixel, source de trafic dans le message WhatsApp), puis tests et déploiement — **je vous présente les changements d'abord** (ci-dessous).
- ❌ Je ne peux pas : accéder à Instagram/Facebook/Meta (aucune connexion), publier, créer le compte pub, lancer une campagne.

## 5. Actions nécessitant votre intervention (pas à pas)

**A. Audit Instagram (10 min)** : envoyez-moi 6 captures d'écran (profil, grille, un Reel + ses stats, Stories, Highlights, Insights 30 jours : Compte → Insights). Je compléterai l'audit (garder/améliorer/remplacer chaque publication). Ne m'envoyez jamais de mot de passe.

**B. Instagram → compte professionnel** : Instagram → Profil → ☰ → Paramètres et confidentialité → Type de compte et outils → Passer à un compte professionnel → Catégorie « Entreprise / Services automobiles ». Ajouter bouton WhatsApp : Modifier le profil → Liens → Ajouter un lien (wa.me/212600989109).

**C. Page Facebook** : facebook.com/pages/create → Nom « PLAQUE PRO » → Catégorie « Services automobiles » → Bio (ci-dessous) → photo de profil = `06-photo-de-profil.png`, couverture 820×312 (je peux la produire) → Bouton « Envoyer un message WhatsApp » (Page → Modifier le bouton → WhatsApp → numéro 212600989109).

**D. Liaison + Business Suite** : business.facebook.com → Paramètres → Comptes → Pages (ajouter la Page) et Comptes Instagram (ajouter @plaquepro_maroc) ; Paramètres de la Page → Comptes liés → Instagram. Ajoutez l'authentification à deux facteurs sur Facebook et Instagram.

**E. Business Portfolio + compte pub** : Paramètres de l'entreprise → Comptes → Comptes publicitaires → Ajouter → Créer. Devise **MAD**, fuseau Africa/Casablanca. **Le moyen de paiement reste à saisir par vous seul** (je ne touche à aucun paramètre financier).

**F. Dataset (Pixel)** : Gestionnaire d'événements → Connecter des sources de données → Web → nom « PLAQUE PRO Web » → copiez l'**ID du dataset** (15-16 chiffres, non secret) et donnez-le moi, ou ajoutez-le vous-même sur Netlify : Site configuration → Environment variables → `NEXT_PUBLIC_META_PIXEL_ID`.

**G. Liens sociaux sur le site** : mêmes variables Netlify : `NEXT_PUBLIC_INSTAGRAM_URL` = https://www.instagram.com/plaquepro_maroc/ , `NEXT_PUBLIC_FACEBOOK_URL` = URL de la Page. Puis redéploiement (je peux le faire).

## 6. Pixel / événements : modifications de code proposées (**non appliquées, à valider**)

État du code : un pixel est déjà prévu, chargé **seulement après consentement cookies** (bandeau déjà codé, apparaît dès qu'un ID est défini). Les événements existants sont envoyés comme événements *personnalisés* (`whatsapp_click`, `model_select`) — peu exploitables par l'optimisation Meta.

| Changement | Pourquoi | Impact |
|---|---|---|
| Ajouter `PageView` (automatique) + **`ViewContent`** quand l'offre choisie change (valeur 283/370/405 DH, devise MAD) | Audiences et optimisation | Faible, code ~10 lignes |
| Clic WhatsApp → événement standard **`Lead`** avec `value` = prix de l'offre choisie, `currency: MAD`, `content_name` = offre | Mesurer l'intention. **Jamais `Purchase`** | Faible |
| Garder aussi un événement perso `WhatsAppClick` | Lisibilité des rapports | Nul |
| Ajouter un paramètre source dans le message WhatsApp (ex. « Réf : IG-reel ») à partir de `utm_source` | Savoir quelles pubs/posts amènent des conversations | Modifie légèrement les messages préremplis (texte à valider) |
| **`Purchase`** uniquement après commande **réellement confirmée** : import manuel hebdomadaire d'un fichier (téléphone hashé, date, montant) dans Gestionnaire d'événements → *Conversions hors ligne / import CSV* | Vrai ROAS, sans backend | Aucun code ; 5 min/semaine |
| **Conversions API (serveur)** : pas maintenant. Utile quand > ~50 commandes/mois et un outil de suivi (CRM). Avant cela, l'import CSV suffit | Éviter la complexité | — |

Conformité : le pixel part seulement si le visiteur accepte ; vérifier avec la politique de confidentialité du site et la déclaration CNDP (loi 09-08) — à valider par vous/juriste.

**Test** : Gestionnaire d'événements → Tester les événements → coller l'URL du site → vérifier `PageView`, `ViewContent`, `Lead` ; installer Meta Pixel Helper (Chrome).

## 7. Budget estimatif (hypothèses, à ajuster)

| Poste | Estimation |
|---|---|
| Outils (Canva gratuit / CapCut gratuit) | 0 DH |
| Contenus Reels (téléphone, lumière du jour) | 0 DH (ou 200-400 DH accessoires : fond, éclairage) |
| Phase 0-3 (base + organique) | 0 DH publicité |
| **Test publicitaire** (semaine 4, 14 jours) | **30–40 DH/jour ≈ 420–560 DH** |
| Phase suivante si ≥ 3 conversations/jour qualifiées | 80–150 DH/jour, à décider sur les chiffres |

Ordres de grandeur seulement : je n'ai aucune donnée de coût réel au Maroc pour votre niche ; seul le test le dira. Marge à vérifier : à 283 DH la paire, si le coût d'une conversation WhatsApp est de 8 DH et que 1 conversation sur 6 devient commande, le coût d'acquisition ≈ 48 DH. À comparer avec votre marge réelle (que je ne connais pas).

## 8. Plan d'exécution 30 jours

**Semaine 1 — Base** : (vous) §5 A-G ; (moi) bio, Highlights, visuels, scripts ; décider délai réel ; réponses WhatsApp types. Objectif : profils complets, pixel actif, liens site ↔ réseaux.
**Semaine 2 — Contenu** : 4 posts + 3 Reels + Stories quotidiennes (voir calendrier). Objectif : 10 Stories, 7 publications, 150 visites site depuis IG (lien en bio).
**Semaine 3 — Preuve & conversion** : premières photos de livraisons/poses (avec accord clients), Reels « avant/après », FAQ en Stories ; relance en Story « répondez avec votre ville ». Objectif : ≥ 10 conversations WhatsApp organiques.
**Semaine 4 — Test payant** : seulement si pixel validé + 9 posts en ligne + délai défini. Campagne A « Conversations WhatsApp » Casablanca, 3 annonces, 14 jours (fichier 02 §C). Revue à J+7 et J+14.

**KPIs** : visites site, clics WhatsApp (Lead), conversations démarrées, commandes confirmées, coût par conversation, coût par commande, taux de réponse < 10 min.
**Règles d'arrêt/optimisation** : couper une annonce après 400 DH de dépense sans conversation ; ne rien changer avant 3 jours ou 50 clics ; doubler un budget de 20 % max à la fois.

## International
Je **ne recommande aucune campagne hors Maroc** : livraison, conformité des plaques et règles locales non vérifiées. Seule piste cohérente : **MRE (Marocains résidant à l'étranger)** ciblés depuis l'étranger pour une commande livrée au Maroc à un proche — à tester plus tard, après les premières commandes, car le parcours WhatsApp et la livraison sont déjà ceux du Maroc.

## Points à confirmer par vous
Délai de fabrication réel · preuve « ORIGINAL ALLEMANDE » · accord pour afficher les photos clients · qui répond sur WhatsApp et quand · marge par offre · statut du compte Instagram (professionnel ?).
