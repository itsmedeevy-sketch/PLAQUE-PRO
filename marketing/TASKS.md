# PLAQUE PRO — Tableau de suivi marketing

Mis à jour : 9 décembre 2026. Légende : ✅ terminé · 🔄 en cours · ⛔ bloqué · ⏳ en attente de votre intervention.

## Accès réels (audit)
| Outil | Accès | Détail |
|---|---|---|
| Dépôt GitHub PLAQUE-PRO | ✅ lecture/écriture | branches : `main`, `feature/prix-283-supports`, `feature/tracking-meta`, `marketing/preparation` |
| Netlify (site plaquepro) | ✅ lecture + déploiement via connecteur | **aucun déploiement sans votre accord** ; variables d'environnement du site : non vérifiées |
| Instagram / Facebook / Business Suite / Ads Manager | ⛔ aucun accès | aucun connecteur Meta ; les domaines Meta sont refusés par le réseau de la session ; aucun jeton |
| WhatsApp Business | ⛔ aucun accès | idem |
| Google Analytics / Search Console | ⛔ aucun accès | non connectés |

## Tâches
| # | Tâche | Statut | Preuve / détail |
|---|---|---|---|
| 1 | Audit du site mobile/desktop | ✅ | 3 offres, WhatsApp, FR/AR, sans erreur console |
| 2 | Audit des accès | ✅ | tableau ci-dessus |
| 3 | Étude marché + plan Meta Ads + budget | ✅ | `marketing/strategy/03…05` |
| 4 | **Tracking Meta dans le code** (ViewContent, Lead avec valeur MAD, Réf WhatsApp) | ✅ branche `feature/tracking-meta`, **non déployé** | 40 tests OK, build OK, test navigateur avec Pixel simulé : 29 contrôles OK (aucun suivi avant consentement/refus ; PageView ; ViewContent 283/370/405 ; Lead 405 ; aucun Purchase ; Réf FR/AR) |
| 5 | Visuels : accroche, offres, support, étapes, arabe, profil | ✅ | `marketing/visuals/01…06` |
| 6 | Visuels : couverture Facebook, 7 Highlights, 3 Stories | ✅ | `marketing/visuals/07…17` |
| 7 | Réponses WhatsApp, suivi commandes (CSV), export Purchase hors ligne | ✅ | `marketing/operations/` ; script testé (hash SHA-256 vérifié) |
| 8 | Audit du compte Instagram | ⏳ | besoin de 6 captures (voir ci-dessous) |
| 9 | Création Page Facebook, Business Portfolio, compte pub, WhatsApp Business | ⏳ | étapes dans `05-tracking-taches-et-calendrier.md` §3 |
| 10 | ID du Pixel/Dataset | ⏳ | à créer dans Gestionnaire d'événements puis à me donner (non secret) |
| 11 | Déployer le tracking + liens sociaux en production | ⏳ | **attend votre accord explicite** (+ ID du Pixel) |
| 12 | Engagements « préparation sous 24 h » et « paiement à la livraison » sur le site/annonces | ⏳ | **attend votre confirmation** que l'organisation peut les tenir ; textes prêts dans `operations/06` |
| 13 | Vérifier l'autorisation légale de fabriquer/vendre les plaques | ⏳ | à confirmer auprès de la NARSA/juriste — **bloquant avant toute publicité** |
| 14 | Coûts de revient et marge (pour le CPA maximal) | ⏳ | tableau à remplir dans `04-plan-financier-et-meta-ads.md` §1 |
| 15 | Publier / lancer une campagne | ⛔ interdit sans votre accord | — |

## Problèmes rencontrés
- Meta, Instagram et WhatsApp sont inaccessibles depuis cet environnement (réseau + aucun connecteur). Je ne contourne rien.
- Le test « événement par défaut » : l'offre « Plaque seule » est sélectionnée par défaut, donc `ViewContent` ne part que lorsque le visiteur change de choix. À décider si l'on veut un `ViewContent` au chargement du configurateur.
- Information réglementaire contradictoire (31/12/2026) : aucun contenu d'urgence.

## Ce que j'attends de vous (par ordre d'utilité)
1. **6 captures Instagram** : profil, grille, un Reel avec ses statistiques, Stories, Highlights, Insights (30 jours). Ouvrir l'app → profil → ☰ → *Insights*.
2. **Créer le Dataset** : business.facebook.com → *Gestionnaire d'événements* → *Connecter des sources de données* → *Web* → nom « PLAQUE PRO Web » → copier l'ID à 15-16 chiffres et me l'envoyer.
3. Confirmer 24 h / paiement à la livraison / autorisation légale / coûts de revient.
4. Dire « go » pour que je déploie le tracking (branche `feature/tracking-meta`).

## Prochaine action concrète
Dès réception de l'ID du Pixel et de votre « go » : définir `NEXT_PUBLIC_META_PIXEL_ID` et les liens sociaux sur Netlify, déployer `feature/tracking-meta`, tester en production (consentement, ViewContent, Lead) puis vous envoyer les preuves.
