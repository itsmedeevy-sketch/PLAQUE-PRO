# Opérations WhatsApp : réponses types et suivi des commandes

> **Statut des engagements.** Les points marqués **[À CONFIRMER]** (préparation sous 24 h, paiement à la livraison) sont des objectifs communiqués par le responsable de PLAQUE PRO. Ils ne doivent apparaître dans une réponse client, une annonce ou le site **qu'après confirmation explicite** que l'organisation peut les tenir (aucun engagement commercial n'est pris sans accord).

## 1. Réponses rapides (WhatsApp Business → Outils → Réponses rapides)
| Raccourci | Texte |
|---|---|
| /bienvenue | Bonjour, merci de votre message 👋 Quelle offre vous intéresse : plaques seules (283 DH), plaques + supports (370 DH) ou plaques + supports personnalisés (405 DH) ? Dans quelle ville faut-il livrer ? |
| /prix | Nos offres, prix par paire : plaques 283 DH · plaques + supports 370 DH · plaques + supports personnalisés (texte de votre choix sur les supports) 405 DH. La personnalisation concerne uniquement les supports. |
| /livraison | À Casablanca : livraison et installation gratuites. Dans le reste du Maroc : livraison gratuite. |
| /documents | Nous vous indiquons la liste exacte des documents lors de la vérification de votre dossier, par un canal sécurisé. Merci de ne pas envoyer de documents avant confirmation de notre part. |
| /verification | Avant toute fabrication, nous comparons vos informations aux documents du véhicule. Si quelque chose ne correspond pas, nous vous le signalons. |
| /personnalisation | Vous choisissez librement le texte des supports (prénom, nom, marque ou autre, 24 caractères maximum). Les plaques d'immatriculation ne sont jamais personnalisées. |
| /delai **[À CONFIRMER]** | Votre commande est préparée sous 24 heures après validation de votre dossier. |
| /paiement **[À CONFIRMER]** | Le paiement à la livraison est possible lorsqu'il est disponible pour votre zone ; nous vous le confirmons dans la conversation. |
| /confirmation | Votre commande est confirmée : [offre], [total] DH, livraison [ville]. Nous revenons vers vous pour le rendez-vous. |
| /relance | Bonjour, avez-vous pu réfléchir à votre commande ? Nous restons disponibles. |
| /absence | Merci de votre message. Nous vous répondons dès que possible, généralement dans la journée. |
Message d'accueil automatique : « Bienvenue chez PLAQUE PRO. Dites-nous votre offre et votre ville, nous répondons rapidement. »
**Règles** : répondre en moins de 10 minutes en journée ; ne jamais demander carte grise/CIN avant la vérification ; ne jamais promettre une installation hors Casablanca ; ne jamais dire « garanti », « agréé », « officiel ».

## 2. Qualification d'une conversation (4 questions)
1. Offre souhaitée ? 2. Ville ? 3. Texte souhaité sur les supports (offre 405) ? 4. Quand souhaitez-vous être livré ?

## 3. Suivi : de la conversation à la commande confirmée
Fichier : `suivi-commandes-modele.csv` (à copier dans Google Sheets / Excel). Une ligne par conversation. Statuts : `nouveau` → `qualifie` → `devis_envoye` → `commande_confirmee` → `livre` (ou `perdu`, avec motif).
**Seul le statut `commande_confirmee` (selon votre règle : acompte, accord écrit ou livraison planifiée) compte comme vente.** Un clic ou une conversation n'est jamais une vente.

## 4. Export des ventes réelles vers Meta (import hors ligne)
Script : `marketing/operations/export_meta_offline.py` — lit le CSV de suivi, ne garde que `commande_confirmee`/`livre`, normalise et **hache en SHA-256** le téléphone (jamais de numéro en clair), et produit un fichier prêt pour **Gestionnaire d'événements → Conversions hors ligne / Importer**.
```bash
python3 marketing/operations/export_meta_offline.py marketing/operations/suivi-commandes-modele.csv > meta-purchases.csv
```
Format exact des colonnes à vérifier dans Gestionnaire d'événements au moment du premier import (Meta peut faire évoluer le modèle). Rien n'est envoyé automatiquement : l'import reste une action manuelle.
