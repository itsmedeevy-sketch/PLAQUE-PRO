# PLAQUE PRO — Design system & architecture

## Direction : simple, claire, commerciale
Un client marocain doit comprendre en quelques secondes **ce qu'on vend** (plaques d'immatriculation) et **comment commander** (commander sur WhatsApp). Pas d'effets, pas de scène, pas de décor : du blanc, du texte noir, de grandes images de plaques, de gros boutons.

### Palette (strictement noir / blanc / gris, aucun dégradé)
| Token | Valeur | Usage |
|---|---|---|
| `paper` | `#FFFFFF` | fond principal |
| `ink` | `#0A0A0A` | texte, boutons principaux, section Contact |
| `mist` | `#F4F4F5` | panneaux d'images, section alternée |
| `line` | `#D4D4D8` | filets, bordures |
| `steel` | `#52525B` | texte secondaire (contraste 7.7:1 sur blanc) |
| `fog` | `#A1A1AA` | texte secondaire sur fond noir |

Les états (erreur, focus, sélection) se distinguent par la **forme** (icône, bordure épaisse, fond gris), jamais par une couleur d'accent. Un test navigateur vérifie qu'aucun élément n'a de couleur saturée ni de dégradé.

### Typographie et rythme
Manrope Variable (auto-hébergée). Corps 17 px minimum, titres 800 en casse normale, interlettrage léger. Sections `py-20/28`, boutons ≥ 52 px de haut, cibles tactiles ≥ 32 px, mobile d'abord (testé à 320, 390, 768, 1024+).

## Offre 283 DH (section « Tarif »)
Section `#offre` juste après le hero : carte premium (283 DH en grand, « la paire de plaques », 4 éléments inclus), puis deux blocs **jamais mélangés** — *Casablanca* (299 DH, livraison et installation incluses) et *Hors Casablanca* (« Contactez-nous pour le tarif de livraison et d'installation », bouton WhatsApp dédié, **aucun chiffre**). Le prix vient d'une seule constante (`OFFER.price`) : hero, offre, FAQ, étapes, messages WhatsApp, JSON-LD et tests suivent. Le prix de la paire est rappelé sur la carte « Plaques automobiles » ; motos et utilitaires restent « nous contacter ». Aucun service, délai ou garantie n'est ajouté ; « incluses » n'apparaît jamais sans « Casablanca ». Le hero propose « Commander ma paire — 299 DH » (WhatsApp, message prérempli) ; l'ancien CTA « Demander un devis » reste dans l'en-tête, les cartes et le contact.

## Structure (6 sections)
1. **Accueil** — H1 « Plaques d'immatriculation au Maroc », court texte, bouton « Commander » (WhatsApp direct), grande image, 3 points de réassurance.
2. **Nos modèles de plaques** — 1 grande carte (plaques automobiles ; motos et utilitaires non proposés) : image, description, formats possibles, bouton « Commander » (WhatsApp direct avec le modèle ; ancien préremplissage supprimé le formulaire).
3. **Comment commander** — 3 étapes.
4. **Questions fréquentes** — 8 questions, accordéon natif `<details>` (sans JavaScript).
5. **Contact WhatsApp** — bouton WhatsApp en premier, puis formulaire professionnel / partenariat. Le footer porte les mentions légales.

Supprimés par rapport à la version précédente : scène hero/parallaxe, bandeau d'engagements, configurateur, carte de livraison, section B2B dédiée, « Pourquoi », CTA final et Framer Motion (la question « livrez-vous dans ma ville ? » reste dans la FAQ ; le B2B passe par l'onglet « Partenariat » du formulaire).

## Langues : français (défaut) et arabe (RTL)
- `/` = français, `/ar` = arabe. Sélecteur **FR | العربية** dans le header (visible aussi sur mobile), la section courante est conservée au changement de langue. Aucune donnée stockée : la langue est dans l'URL.
- Deux layouts racine : `app/(fr)/layout.tsx` (`<html lang="fr" dir="ltr">`) et `app/(ar)/ar/layout.tsx` (`<html lang="ar" dir="rtl">` dès le HTML serveur). Pages statiques, `hreflang` fr / ar / x-default, canonical par langue, `og:locale` ar_MA, sitemap avec `/ar`, JSON-LD (FAQPage) dans la langue de la page, 404 globale bilingue (`app/global-not-found.tsx`).
- **Tous les textes** sont dans `lib/i18n.ts` (un dictionnaire `fr`, un dictionnaire `ar`). Le type de l'arabe est dérivé du français : une clé oubliée ne compile pas. Un test vérifie aussi qu'aucun texte arabe n'est vide, recopié du français ou sans caractère arabe.
- Mise en page RTL : propriétés logiques Tailwind (`start`/`end`, `ms`/`me`), grilles qui s'inversent seules, champs téléphone/e-mail forcés en LTR, plaques-spécimens non miroirées. Police : Manrope (latin) + Cairo (arabe, auto-hébergée) ; interlettrage supprimé en arabe (il casse la liaison des lettres) et interligne augmenté.
- Valeurs techniques inchangées en français : types d'activité envoyés à l'API (`Garage`, …) et validation. L'API reçoit en plus `lang` ("fr" | "ar") pour répondre dans la bonne langue.
- Pages légales : **volontairement non modifiées et en français uniquement** ; depuis `/ar` les liens du footer sont libellés « (بالفرنسية) » et marqués `hreflang="fr"`.
- **La traduction arabe doit être relue par un locuteur natif** (terminologie : « لوحات الترقيم », « البطاقة الرمادية », …) avant mise en ligne.

## Présentation commerciale (tarifs, retrait/livraison)
- **Tarifs** : chaque carte affiche « Tarif : nous contacter ». Un prix n'apparaît que si `TRUTH.pricingConfirmed` est `true` **et** que `price` est renseigné pour ce modèle dans `lib/catalog.ts`.
- **Retrait / livraison** : bloc sous les 3 étapes. Tant que `LOGISTICS.*.confirmed` est `false` (`lib/config.ts`), il indique seulement que les modalités sont confirmées dans le devis. Une fois confirmés, renseigner un texte par langue (et les zones) : seul ce qui est confirmé et renseigné s'affiche.
- **WhatsApp** : bouton « Commander sur WhatsApp » sur chaque modèle (message prérempli avec le modèle, sans donnée personnelle), dans « Comment commander », dans Contact, plus le bouton flottant. Tous les messages existent en FR et en AR.

## Photos
Aucune photo n'est fournie avec le projet. Tant qu'elles manquent, le site montre des **spécimens illustratifs étiquetés** (numéros masqués, filigrane « SPÉCIMEN », jamais présentés comme modèles officiels). Déposer un fichier dans `public/media/` suffit à le remplacer (détection automatique au build) :

| Fichier | Emplacement |
|---|---|
| `plaque-auto.jpg` | cartes des modèles (ratio 4:3) |

Ne photographier que de vraies plaques dont le numéro est flouté ou fictif, avec droit d'usage.

## Règle d'or : honnêteté commerciale
Aucun prix, délai, dimension, certification, avis ou chiffre n'est écrit en dur. Tout passe par des drapeaux/données :

| Sujet | Où | Par défaut |
|---|---|---|
| **Offre principale (confirmée)** | `lib/config.ts → OFFER` (prix) + `LOGISTICS` (livraison) | **283 DH la paire** (trois offres par paire : plaques 283 DH, supports de plaque allemande 87 DH, les deux 370 DH ; `PRICING.plates` / `PRICING.supports`) ; livraison + installation **incluses à Casablanca uniquement** ; hors Casablanca : livraison gratuite |
| Prix des autres modèles / délais | `lib/config.ts → TRUTH`, `lib/catalog.ts` (`price`) | non affichés, « nous contacter » |
| Formats & dimensions | `lib/catalog.ts` (`confirmed`, `dimensions`) | « confirmés lors de votre commande » |
| Mentions légales | `app/mentions-legales`, `confidentialite`, `conditions-generales` | gabarits `[À COMPLÉTER]` |

## Architecture
```
app/          (fr)/ accueil + 3 pages légales, (ar)/ar/ accueil arabe, /api/quote, sitemap, robots, manifest, OG image, 404 globale
components/   SiteShell, Home, Header (+LanguageSwitcher), Hero (+HeroVideo, HeroLogo), Models (+ProductCard), HowToOrder, Faq,
              Contact (+ProForm), Footer, WhatsAppFloat, Consent, I18n, Cta, Plate, Logo, Icons, LegalPage, JsonLd
lib/          config, catalog, i18n (textes FR/AR), faq, whatsapp, metadata, validate (client+serveur), analytics, media
tests/        validation anti-CIN / immatriculation + parité des traductions FR/AR (node:test)
```

## Conformité & données (loi 09-08) — inchangé
- Le formulaire ne collecte que structure, nom, activité, ville, téléphone, e-mail (facultatif), nb de véhicules, message. **Jamais CIN / carte grise / immatriculation** : avertissement visible + rejet client **et** serveur.
- Consentement explicite, honeypot, limiteur de débit (5 / 10 min / IP, en mémoire ; `x-forwarded-for` à n'utiliser que derrière un proxy de confiance), aucune persistance locale (`QUOTE_WEBHOOK_URL` ou échec explicite).
- Tracking : rien n'est émis sans consentement ; GA/Pixel ne se chargent qu'après « Accepter ». Sans identifiants configurés : aucun cookie tiers, aucune bannière. Événements : `cta_click`, `whatsapp_click`, `model_select`, `quote_submit`, `quote_success`, `quote_error`, `faq_open`.


## Mise à jour : fabricant direct, logo officiel, WhatsApp, section blanche

- **Positionnement** : PLAQUE PRO fabrique directement ses plaques (jamais intermédiaire, revendeur ou plateforme). Aucun texte ne mentionne partenaire ou prestataire ; aucune certification, garantie ou spécification technique n'est inventée. Tests : `tests/i18n.test.ts`.
- **Bouton « Commander » / « اطلبوا »** : remplace tout « Demander un devis ». Lien direct `https://wa.me/212600989109?text=…` (nouvel onglet, `noopener`), sans formulaire intermédiaire. Messages : `lib/i18n.ts → whatsapp.*`. Numéro : `lib/config.ts → SITE.whatsappNumber`.
- **Logo WhatsApp** : glyphe officiel (Simple Icons, CC0) vert #25D366 dans une pastille blanche (`WhatsAppBadge`, `components/Icons.tsx`).
- **Logo officiel** : fichiers fournis, rognés sans retouche (`public/media/logo-plaque-pro-*.png`). Le logo étant sombre, il est posé sur une pastille blanche sur les fonds sombres (`components/Logo.tsx`). Le logo animé de fin de vidéo (vectoriel) est conservé.
- **Section `#offre` (juste après le hero)** : fond blanc pur `#FFFFFF`, texte Midnight, accents lime discrets ; le reste du site reste sombre.
