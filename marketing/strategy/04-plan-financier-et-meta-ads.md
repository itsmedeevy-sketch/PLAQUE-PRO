# PLAQUE PRO — Plan financier et stratégie Meta Ads (version 2)

**Aucune publicité n'est lancée. Aucun paramètre financier n'est touché.** Je n'ai pas vos coûts réels : le calcul est donc donné sous forme de **formule + tableaux par hypothèse**, à compléter avec vos chiffres.

## 1. Rentabilité par commande (formule)
`Marge nette avant pub = Prix − (fabrication plaques + supports + personnalisation + livraison + installation (Casablanca) + frais de paiement/encaissement + casse/retours)`
`CPA de rentabilité (break-even) = marge nette avant pub`
`CPA maximal acceptable = 50 % de la marge nette` pendant la phase de test (le reste couvre vos frais fixes et le risque), à descendre à 35-40 % pour scaler.

### Ce qu'il me faut pour la valeur réelle (à me donner)
| Donnée | 283 DH | 370 DH | 405 DH |
|---|---|---|---|
| Coût de fabrication plaques (paire) | ? | ? | ? |
| Coût supports (paire) | — | ? | ? |
| Coût personnalisation | — | — | ? |
| Livraison (par commande, Casablanca / hors) | ? | ? | ? |
| Installation (temps + trajet) | ? | ? | ? |
| Frais de paiement / retours estimés | ? | ? | ? |

### Tableau de lecture (en attendant vos chiffres) — CPA maximal selon la marge nette
| Marge nette avant pub | CPA break-even | **CPA max (50 %)** | CPA max scaling (35 %) |
|---|---|---|---|
| 60 DH | 60 | **30** | 21 |
| 90 DH | 90 | **45** | 32 |
| 120 DH | 120 | **60** | 42 |
| 150 DH | 150 | **75** | 52 |
Exemple de lecture : si votre marge nette moyenne est 90 DH, vous ne devez pas payer plus de 45 DH pour obtenir une commande confirmée. **Si votre marge nette est inférieure à ~60 DH, la publicité payante n'est probablement pas rentable** (installation gratuite incluse) : améliorer d'abord les coûts ou le panier (offres 370/405).
Risque spécifique : **l'installation gratuite à Casablanca** a un coût de temps/trajet par commande ; la regrouper en tournées.

## 2. Du coût par conversation au coût par commande (hypothèses de calcul, **non des prévisions**)
`CPA = coût par conversation WhatsApp ÷ taux de conversion (conversation → commande confirmée)`
Fourchettes de repère : la seule source marocaine trouvée donne CPC 0,5-2 DH et CPM 10-50 DH ([iambeezy](https://blog.iambeezy.app/fr/publicite-ligne-maroc-roi/), source faible, non datée). Je n'ai **aucune** donnée fiable sur le coût d'une conversation WhatsApp pour votre niche.
| Coût par conversation | Conversion 10 % | 15 % | 20 % |
|---|---|---|---|
| 5 DH | 50 | 33 | 25 |
| 10 DH | 100 | 67 | 50 |
| 15 DH | 150 | 100 | 75 |
→ Pour atteindre un CPA ≤ 45 DH, il faut par exemple conversation à 5 DH avec conversion ≥ 11 %, ou à 10 DH avec conversion ≥ 22 %. **Le taux de conversion dépend de votre réactivité et de votre suivi : c'est le levier numéro 1** (réponse en moins de 10 minutes, message clair, délai/paiement définis).

## 3. Trois scénarios de budget
| | Très prudent | Test raisonnable (recommandé) | Développement |
|---|---|---|---|
| Quand | après 14 jours d'organique + tracking validé | idem | **seulement** si critères de passage atteints |
| Budget/jour | 15 DH | 40 DH | 100 DH |
| Durée | 10 jours | 14 jours | 30 jours |
| **Budget total** | **150 DH** | **560 DH** | **3 000 DH** |
| Objectif | vérifier que tout fonctionne (annonce, WhatsApp, réponses) | mesurer coût/conversation et taux de commande | scaler Casablanca + 1-2 villes |
| Lecture possible | sans valeur statistique | **valeur indicative** | décisions fiables |
| Structure | 1 campagne, 1 ensemble, 2 annonces | 1 campagne, 1 ensemble large, 3 annonces | 2-3 campagnes (acquisition, remarketing, 2e ville) |
**Critères pour passer de « prudent » à « raisonnable » :** réponse WhatsApp < 10 min, délai/paiement définis, ≥ 1 conversation par 30 DH dépensés.
**Critères pour passer au développement (tous requis)** : ≥ 8 commandes confirmées en 14 jours ; **CPA réel ≤ CPA max (50 % de la marge)** ; taux de réponse tenu ; capacité à produire/livrer ×2. Sinon **on ne dépense pas plus** : on améliore l'annonce, le message ou l'offre.
Budget total 90 jours si tout va bien : ≈ 560 + 3 000 = 3 560 DH (plafond ; le développement est conditionnel).

## 4. Comparaison des stratégies publicitaires
| Option | Principe | Avantages | Limites | Verdict |
|---|---|---|---|---|
| **A. Click-to-WhatsApp (message)** | L'annonce ouvre une conversation WhatsApp | Le canal de vente est WhatsApp (très utilisé au Maroc) ; coût par conversation bas ; pas besoin du site ; optimise directement les conversations | Qualité variable (curieux) ; mesure des ventes manuelle ; dépend de votre réactivité | **Choix n°1 pour le test** |
| B. Trafic vers le site | Clic vers le site puis bouton WhatsApp | Le site explique prix/livraison ; événements Pixel (ViewContent, Lead) | Perte entre clic et WhatsApp ; clics bon marché mais peu qualifiés | Phase 2, après installation du Pixel |
| C. Leads/Ventes avec le Pixel | Optimiser sur `Lead` puis sur achats confirmés | Optimisation sur résultats réels | Besoin de volume (≈ 50 événements/semaine) et de Pixel validé | Phase 3 |
| D. Notoriété/vues de Reels | Vidéos vues | Audience, remarketing futur | Pas de ventes directes | Seulement en soutien organique |
**Pourquoi A d'abord** : (1) vos clients passent par WhatsApp ; (2) peu de volume = pas assez de données pour optimiser sur des événements du site ; (3) le coût par conversation donne vite un indicateur ; (4) ne dépend pas du Pixel pas encore installé. Risque principal : conversations non qualifiées → prévoir un **message d'accueil qui pose 2 questions (offre + ville)** et un suivi des commandes confirmées.
Pré-requis technique : Page Facebook liée au numéro WhatsApp Business (voir fichier 05).

## 5. Structure de la campagne de test
- Campagne « C1 — Messages WhatsApp — Casablanca » (objectif **Engagement → Messages**, destination WhatsApp).
- 1 ensemble : Casablanca +30 km, 25-55 ans, tous genres, FR/AR, Advantage+ audience avec intérêts auto en suggestion ; placements Advantage+ (Feed, Reels, Stories, Facebook + Instagram).
- 3 annonces (un seul élément qui varie) : **A** « livraison + pose gratuites » (visuel 01), **B** « support avec votre prénom » (visuel 03), **C** version arabe (visuel 05) ; + 1 Reel vidéo (R1 ou R4) en phase 2.
- Message d'accueil WhatsApp (modèle prêt, voir fichier 02 /bienvenue).
- Textes d'annonces : dans `marketing/content/02-contenus-et-pubs.md` §C ; **retirer toute mention d'urgence réglementaire**.
- Durée minimale avant décision : 7 jours **et** ≥ 300 DH dépensés par annonce candidate (ou ≥ 60 conversations au total).

## 6. KPIs et seuils
| KPI | Où | Seuil de départ |
|---|---|---|
| Coût par conversation | Ads Manager | ≤ 10-15 DH (à calibrer) |
| Conversations/jour | Ads Manager | ≥ 3 à 40 DH/jour |
| Taux de réponse < 10 min | WhatsApp Business | ≥ 90 % |
| Conversation → devis → **commande confirmée** | **votre tableau de suivi** | ≥ 15 % |
| **CPA (coût par commande confirmée)** | calcul | ≤ 50 % de la marge nette |
| CTR lien / hook rate vidéo | Ads Manager | CTR ≥ 1 % ; 3 s de vue ≥ 30 % |
| Fréquence | Ads Manager | < 2,5 |
**Règle de ne pas confondre** : « conversation démarrée » ≠ « prospect qualifié » ≠ « commande confirmée ». Seules les commandes confirmées (payées ou acceptées selon votre règle) comptent comme ventes.

## 7. Optimisation et scaling
1. **J1-3** : ne rien changer (phase d'apprentissage). Vérifier que les messages arrivent.
2. **J3** : couper une annonce après 150 DH sans aucune conversation.
3. **J7** : garder la meilleure annonce (coût par conversation et commande), couper la pire ; tester un nouveau hook.
4. **J14** : bilan CPA réel vs CPA max. Si CPA ≤ max → +20 % de budget tous les 3 jours (jamais plus), sinon pause et correction.
5. Scaling : ajouter **Rabat-Salé** (livraison gratuite seule), puis remarketing quand l'audience existe.
6. Jamais plus d'un changement majeur à la fois.

## 8. Fiche concurrents (à remplir par vous)
| Acteur | Prix paire | Supports | Délai | Livraison | Pose | Avis |
|---|---|---|---|---|---|---|
| Atelier 1 | | | | | | |
| Atelier 2 | | | | | | |
| maplaques.ma | (180 ? à vérifier) | | | | | |
| … | | | | | | |
