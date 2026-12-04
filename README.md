# PLAQUE PRO

Site vitrine & de prise de demande pour une marque marocaine de plaques d'immatriculation — Next.js 16 (App Router), React 19, TypeScript, Tailwind 3. Design simple et commercial, noir / blanc / gris, 5 sections, français (`/`) et arabe RTL (`/ar`).

> Nom **provisoire**. Projet indépendant : tous les fichiers sont à la racine de ce dépôt.

## Démarrer
```bash
cd plaque-pro
cp .env.example .env.local      # renseigner au minimum NEXT_PUBLIC_WHATSAPP_NUMBER
npm install
npm run dev                     # http://localhost:3000
npm run build && npm start      # production
npm test                        # validation anti-CIN / immatriculation + parité FR/AR
npm run typecheck
```
Les variables `NEXT_PUBLIC_*` sont figées **au build** : rebuild après modification.

## Ce qu'il reste à brancher pour être « live »
1. `NEXT_PUBLIC_WHATSAPP_NUMBER` (+ e-mail, téléphone, réseaux).
2. `QUOTE_WEBHOOK_URL` : où arrivent les demandes (CRM, Make, n8n, Apps Script…). Sans lui le formulaire échoue proprement et oriente vers WhatsApp.
3. **Offre 299 DH la paire (Casablanca) : déjà configurée** (`OFFER`, `LOGISTICS` dans `lib/config.ts`). Reste à confirmer en interne : formats/dimensions (`lib/catalog.ts`), prix des motos/utilitaires et de la livraison hors Casablanca, puis éventuellement `TRUTH.pricingConfirmed` / `leadTimesConfirmed` (`lib/config.ts`) et `stats`.
4. Compléter les 3 pages légales (`[À COMPLÉTER]`) et les faire valider juridiquement ; déclaration CNDP si requise.
5. Fournir de vraies photos de plaques pour les cartes (numéros floutés ou fictifs, droit d'usage) : `plaque-auto.jpg`, `plaque-moto.jpg`, `plaque-utilitaire.jpg` dans `public/media/` — elles remplacent automatiquement les spécimens (voir `docs/DESIGN_SYSTEM.md`). Le hero utilise la vidéo commerciale (`docs/HERO_VIDEO.md`) ; vérifier le droit d'usage du badge de marque visible sur la voiture.
6. Faire relire la traduction arabe (`lib/i18n.ts`) par un locuteur natif ; confirmer tarifs (`TRUTH.pricingConfirmed` + `price` dans `lib/catalog.ts`) et modalités de retrait/livraison (`LOGISTICS` dans `lib/config.ts`) : rien ne s'affiche tant que ce n'est pas confirmé.
7. `NEXT_PUBLIC_SITE_URL` + `NEXT_PUBLIC_ALLOW_INDEXING=true` à la mise en ligne (jusque-là : `noindex`).

Design system, règles d'honnêteté commerciale, architecture et conformité : [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md).

## Qualité vérifiée
Tests navigateur réels (desktop, mobile tactile, 320 → 1920 px, reduced-motion, clavier) : 5 sections, titre exact, palette neutre sans dégradé, menu, FAQ, formulaire (erreurs, rejet CIN, envoi), pré-remplissage depuis un modèle, consentement/tracking, API (422/400/429), ancres, pages légales, JSON-LD, absence de chevauchement et de défilement horizontal. Voir `docs/DESIGN_SYSTEM.md`.

## Historique de marque
Renommé de PLAQUEFLOW en **PLAQUE PRO** (dossier, package, métadonnées, logo, textes, WhatsApp, légal). Aucune occurrence de l'ancien nom ne subsiste dans le code ni la documentation. Références techniques volontairement conservées : le préfixe `pf` des clés internes (`pf_consent_v1` en localStorage, événements navigateur `pf:*`) — invisible pour l'utilisateur, et le renommer réinitialiserait les consentements cookies déjà enregistrés. Le champ `source` envoyé au webhook est devenu `plaque-pro-web` : à prendre en compte si un filtre y est branché.

## Refonte « simple et commerciale »
Le design sombre « Premium Automotive Technology » (12 sections, vert électrique, animations) a été remplacé par un site blanc/noir/gris en 5 sections. Règles métier, validations, sécurité, API, tracking conditionnel et pages légales sont inchangés ; configurateur, carte de livraison et section B2B dédiée ont été retirés (voir `docs/DESIGN_SYSTEM.md`).

## Langues et présentation commerciale
Sélecteur FR | العربية (français par défaut, arabe complet en RTL sur `/ar`), tarifs et retrait/livraison conditionnés à leur confirmation, bouton WhatsApp sur chaque modèle. Détails : `docs/DESIGN_SYSTEM.md`. Pages légales inchangées (français uniquement).
