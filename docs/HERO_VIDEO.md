# Vidéo du hero

Le hero affiche la vidéo commerciale PLAQUE PRO (10 s, sans audio) en fond, avec le logo révélé en fin de séquence.

## Fichiers (`public/media/`)
| Fichier | Usage |
|---|---|
| `hero-v1-1080.webm` / `.mp4` | écrans ≥ 768 px (≈ 3,7 Mo / 4,5 Mo) |
| `hero-v1-720.webm` / `.mp4` | mobiles < 768 px (≈ 2,0 Mo / 1,8 Mo) |
| `hero-v1-poster-{1280,1920}.jpg` | affiche = 1re image de la vidéo (aucun écran noir, démarrage sans saut) |
| `hero-v1-still-{1280,1920}.jpg` | image « révélation » : repli sans vidéo (mouvement réduit, économie de données, lecture bloquée) |
| `lib/logoPaths.ts` | logo animé de fin de vidéo (tracés vectoriels, fond transparent) ; le logo officiel fourni est dans `logo-plaque-pro-*.png` |

Le navigateur ne télécharge **qu'un seul** fichier : WebM (VP9) si possible, sinon MP4 (H.264). La vidéo démarre juste après le chargement de la page ; l'affiche couvre ce court délai.

## Comportement
- `autoplay`, `muted`, `loop`, `playsInline`, vidéo décorative (`aria-hidden`) avec un **bouton pause/lecture** (accessibilité).
- **Desktop (≥ 1024 px)** : plein écran (`100svh`), `object-fit: cover`, texte en bas à gauche (à droite en arabe) sur un voile sombre discret ; le paragraphe est masqué sur les écrans bas pour ne jamais couvrir la plaque.
- **Mobile / tablette** : bande pleine largeur en **16:10, centrée** — c'est le plus large cadrage qui garde la plaque **entière** à chaque plan serré (un 4:3 coupe « MA » et « 00 »). Aucune déformation.
- **Repli image fixe + logo fixe** : `prefers-reduced-motion`, économie de données (`saveData`) ou connexion 2G, lecture refusée par le navigateur, fichiers introuvables.
- Pause automatique quand le hero sort de l'écran (batterie).
- **Logo** : la vidéo n'en contient pas, il est superposé à `LOGO_AT = 8,45 s` (`components/HeroVideo.tsx`), **synchronisé sur l'horloge de la vidéo** (`requestVideoFrameCallback`), pas sur un minuteur. Il disparaît au redémarrage de la boucle.

## Remplacer la vidéo
```bash
scripts/encode-hero-video.sh /chemin/nouvelle-video.mp4 v2   # encode + affiches (STILL_AT=9.7 pour l'image de repli)
```
Puis mettre `BASE = "/media/hero-v2"` et ajuster `LOGO_AT` dans `components/HeroVideo.tsx`. Le nom versionné évite le cache navigateur de 1 an appliqué à `/media`.

Variante portrait (optionnelle) : une version 9:16 dédiée permettrait un plein écran vertical sur mobile ; il suffit de l'encoder et d'ajouter une variante dans `HeroVideo.tsx`.

## À valider
- La voiture de la vidéo laisse voir un **badge de marque tiers** (les anneaux d'un constructeur) : vérifier le droit d'usage commercial, ou régénérer / retoucher le plan.
- Le plan montre une plaque réelle au format marocain (`MA | 12345 | ب/B | 00`) : c'est un spécimen, à ne jamais remplacer par un vrai numéro.
