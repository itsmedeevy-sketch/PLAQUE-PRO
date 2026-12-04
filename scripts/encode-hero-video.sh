#!/usr/bin/env bash
# Encode la vidéo du hero à partir d'un MP4 source 1080p (avec ou sans audio).
# Usage : scripts/encode-hero-video.sh /chemin/source.mp4 [version]
# Produit dans public/media/ : hero-<v>-1080.{mp4,webm}, hero-<v>-720.{mp4,webm}, affiches et image « révélation ».
# Pré-requis : ffmpeg (libx264, libvpx-vp9) et sharp (déjà installé avec le projet).
set -euo pipefail
SRC="${1:?source.mp4 manquant}"; V="${2:-v1}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/public/media"; mkdir -p "$OUT"
TAG="-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv"
# Desktop 1080p / mobile 720p, sans audio, image-clé toutes les 2 s, couleurs balisées BT.709
ffmpeg -v error -y -i "$SRC" -an -vf "scale=1920:1080:flags=lanczos,fps=24" -c:v libx264 -preset slow -crf 24 -profile:v high -level 4.1 -pix_fmt yuv420p -g 48 $TAG -movflags +faststart "$OUT/hero-$V-1080.mp4"
ffmpeg -v error -y -i "$SRC" -an -vf "scale=1920:1080:flags=lanczos,fps=24" -c:v libvpx-vp9 -crf 33 -b:v 0 -row-mt 1 -deadline good -cpu-used 2 -g 48 -pix_fmt yuv420p $TAG "$OUT/hero-$V-1080.webm"
ffmpeg -v error -y -i "$SRC" -an -vf "scale=1280:720:flags=lanczos,fps=24" -c:v libx264 -preset slow -crf 25 -profile:v high -level 4.0 -pix_fmt yuv420p -g 48 $TAG -movflags +faststart "$OUT/hero-$V-720.mp4"
ffmpeg -v error -y -i "$SRC" -an -vf "scale=1280:720:flags=lanczos,fps=24" -c:v libvpx-vp9 -crf 34 -b:v 0 -row-mt 1 -deadline good -cpu-used 2 -g 48 -pix_fmt yuv420p $TAG "$OUT/hero-$V-720.webm"
# Affiche = 1re image (démarrage sans saut) ; image « révélation » = repli (mouvement réduit, vidéo indisponible)
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
ffmpeg -v error -y -ss 0.04 -i "$SRC" -frames:v 1 "$TMP/poster.png"
ffmpeg -v error -y -ss "${STILL_AT:-9.7}" -i "$SRC" -frames:v 1 "$TMP/still.png"
node -e '
const sharp = require(process.argv[1] + "/node_modules/sharp");
(async () => { for (const n of ["poster", "still"]) for (const w of [1920, 1280])
  await sharp(process.argv[2] + "/" + n + ".png").resize(w).jpeg({ quality: w === 1920 ? 78 : 76, mozjpeg: true, progressive: true }).toFile(process.argv[3] + "/hero-" + process.argv[4] + "-" + n + "-" + w + ".jpg"); })();
' "$(cd "$(dirname "$0")/.." && pwd)" "$TMP" "$OUT" "$V"
ls -la "$OUT" | grep "hero-$V"
echo "N'oubliez pas : changer BASE dans components/HeroVideo.tsx si vous changez de version, et LOGO_AT si la vidéo change."
