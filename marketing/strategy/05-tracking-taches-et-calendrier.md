# PLAQUE PRO — Tracking, tâches et calendrier 30 jours (version 2)

## 1. Analyse du fonctionnement du site (Next.js) avant toute modification
Constats dans le code (lus, rien modifié) :
- Site Next.js 16 (FR `/`, AR `/ar`). Déploiement par upload sur Netlify (non relié à GitHub).
- Pixel Meta et Google Analytics : chargés **uniquement si** `NEXT_PUBLIC_META_PIXEL_ID` / `NEXT_PUBLIC_GA_ID` sont définis **et** si le visiteur accepte le bandeau cookies. En production : variables non définies → aucun suivi.
- Événements actuels (`lib/analytics.ts`) : `cta_click`, `whatsapp_click`, `model_select`, `quote_submit`, … Envoyés au Pixel comme événements **personnalisés** (`trackCustom`) — insuffisant pour l'optimisation Meta.
- Les clics WhatsApp du site passent par un composant bouton unique (`Cta`) et un bouton flottant → faciles à instrumenter.
- Liens Instagram/Facebook : variables d'environnement (`NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_FACEBOOK_URL`) vides → aucun lien.

## 2. Plan de tracking (modifications **à valider avant toute implémentation**)
| # | Changement | Détail | Effet |
|---|---|---|---|
| 1 | Définir `NEXT_PUBLIC_META_PIXEL_ID` (ID du dataset, non secret) | variable Netlify, vous ou moi sur votre accord | active le Pixel après consentement |
| 2 | `PageView` automatique | déjà prévu dans le snippet | visites |
| 3 | `ViewContent` | quand l'offre choisie change dans le configurateur ; `content_name` = offre, `value` = 283/370/405, `currency` = MAD | intérêt par offre |
| 4 | **`Lead`** au clic WhatsApp | `value` = prix de l'offre (sinon 0), `currency` = MAD, pas de donnée personnelle | prospect (intention), **pas une vente** |
| 5 | Événement personnalisé `WhatsAppClick` | conservé pour la lecture | rapports |
| 6 | **Aucun `Purchase` côté navigateur** | un clic WhatsApp n'est jamais une vente | — |
| 7 | **`Purchase` réel** | après commande confirmée : import manuel hebdomadaire (CSV : date, valeur, MAD, e-mail/téléphone hashés) dans Gestionnaire d'événements → *Conversions hors ligne / Importer* | vrai ROAS sans développement |
| 8 | Source du trafic dans le message WhatsApp | ex. « Réf : IG-bio / FB-ad-A » ajoutée au texte prérempli à partir de `utm_source` | savoir quelle annonce amène la conversation |
| 9 | Liens Instagram / Facebook sur le site | variables Netlify | passerelle et confiance |
| 10 | Conversions API (serveur) | **plus tard** : utile à ≥ ~50 commandes/mois ; pour les annonces WhatsApp, Meta propose aussi un suivi des conversions de messagerie (à vérifier selon que vous utilisez l'application WhatsApp Business ou l'API) | — |
**Impact** : changements de code limités (≈ 30-40 lignes dans `lib/analytics.ts`, `Configurator.tsx`, `Cta.tsx`) ; aucun changement visuel ; le texte du message WhatsApp reçoit une ligne « Réf » (à valider).
**Conformité** : consentement déjà géré par le bandeau ; vérifier la page confidentialité et la déclaration CNDP (loi 09-08) — validation juridique de votre côté.
**Tests** : Gestionnaire d'événements → *Tester les événements* + extension Meta Pixel Helper ; vérifier PageView, ViewContent, Lead dans la console de test **avant** toute publicité.

## 3. Mise en place Meta Business (étapes pour vous — je n'ai aucun accès)
1. **Business Portfolio** : business.facebook.com → Créer un portfolio (nom PLAQUE PRO, votre e-mail pro). Activer l'authentification à deux facteurs (Paramètres → Centre de sécurité).
2. **Page Facebook** : facebook.com/pages/create → PLAQUE PRO, catégorie « Services automobiles », description (fichier 02 §B), photo de profil `visuals/06-photo-de-profil.png`, couverture à produire (je la fais sur demande), bouton « WhatsApp ».
3. **Liaison Instagram** : Instagram → Modifier le profil → Page → relier la Page ; Business Suite → Paramètres → Comptes Instagram → Ajouter. Passer Instagram en compte professionnel.
4. **WhatsApp Business** : utiliser l'application **WhatsApp Business** sur +212600989109 ; profil (nom, catégorie, adresse/ville, horaires, site), catalogue (3 offres), message d'accueil, réponses rapides ; puis Page → Paramètres → Comptes liés → WhatsApp (liaison requise pour les annonces Click-to-WhatsApp).
5. **Compte publicitaire** : Paramètres de l'entreprise → Comptes → Comptes publicitaires → Créer (devise MAD, fuseau Africa/Casablanca). **Moyen de paiement : vous seul** (je ne touche à aucun paramètre financier). Définir une **limite de dépense** (ex. 560 DH) pour vous protéger.
6. **Dataset (Pixel)** : Gestionnaire d'événements → Connecter des sources → Web → « PLAQUE PRO Web » → copier l'ID → variable Netlify (étape 2.1).
7. **Domaine** : Sécurité de la marque → Domaines → ajouter `plaquepro.netlify.app` (vérification par meta-tag : à faire avec moi ; un domaine propre `plaquepro.ma` est recommandé à terme pour la crédibilité).
8. Rôles : ajouter uniquement les personnes nécessaires (principe du moindre privilège). **Ne m'envoyez jamais de mots de passe.**

## 4. Calendrier de travail — 30 jours (J1 = jour de votre validation)
| Période | Moi (Claude) | Vous | Livrable / critère de sortie |
|---|---|---|---|
| **J1-3** | Corrections des docs, couverture Facebook, bio finale, réponses WhatsApp, Highlights (couvertures) | Captures Instagram ; fiche concurrents (30 min) ; coûts (§1 plan financier) ; décider délai + paiement + autorisation légale | Données reçues, base décidée |
| **J3-7** | Audit Instagram (avec captures) ; scripts finaux | Business Portfolio, Page, liaison IG, WhatsApp Business, compte pub (limite de dépense) | Profils prêts, **rien publié sans accord** |
| **J7-10** | Implémentation tracking (sur accord) + liens sociaux + tests + déploiement | ID du dataset, accord | Pixel validé dans Events Manager |
| **J8-21** | Contenus (calendrier 02), visuels supplémentaires, légendes FR/darija | Filmer 3-4 Reels (scripts), publier après validation, répondre aux messages | 8 publications + 3 Reels + Stories |
| **J21-22** | Revue de la préparation, checklist de lancement | **Accord écrit** de lancer le test | Go/No-go |
| **J22-35** | (hors 30 jours) campagne C1, suivi quotidien léger, bilans J3/J7/J14 | Réponse < 10 min, suivi des commandes confirmées | CPA mesuré |
| **Fin** | Rapport de résultats et décision de budget | Décision | Scénario suivant ou pause |
Le **premier euro/dirham publicitaire** n'est dépensé qu'après J21-22 et votre accord explicite. (Le test lui-même tombe donc après les 30 jours si l'on respecte le tracking et le contenu d'abord.)

## 5. Tâches que je peux réaliser moi-même
- Rédiger/ajuster contenus, scripts, légendes FR/darija, réponses WhatsApp, fiches.
- Créer/décliner les visuels (formats feed, Stories, couverture Facebook).
- Modifier le code du site (liens sociaux, événements, Réf. WhatsApp), le tester (tests, build, navigateur) et le déployer **sur votre feu vert**.
- Préparer le fichier d'import `Purchase`, le tableau de suivi (conversations → commandes), les rapports de résultats à partir de captures/exports que vous fournissez.
- Analyser les chiffres que vous me transmettez et proposer les optimisations.

## 6. Tâches qui nécessitent votre intervention (aucun accès Meta ici)
- Toute action dans Instagram, Facebook, Business Suite, Ads Manager, WhatsApp Business (création, liaison, paiement, publication, lancement).
- Fournir : captures Instagram, ID du dataset, coûts de revient, délai, mode de paiement, autorisation légale de vente des plaques, photos/vidéos.
- Valider chaque publication et la campagne avant lancement.
- Compléter la fiche concurrents.
