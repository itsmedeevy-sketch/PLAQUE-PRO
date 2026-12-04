/**
 * Logo officiel PLAQUE PRO (fichier fourni : ni redessiné, ni recoloré, ni déformé).
 * Version à fond transparent : seul le fond blanc extérieur a été retiré (les blancs du dessin — plaque, pare-brise, phares — sont conservés).
 * Le logo est graphite + vert : il se pose sur surface claire (en-tête et bandeau du pied de page), sans pastille.
 * Fichiers : public/media/logo-plaque-pro-transparent.png (rogné) + déclinaisons 640 / 1280 px pour Retina.
 */
const SIZES = {
  header: "h-5 min-[360px]:h-[1.6rem] min-[390px]:h-7 min-[430px]:h-8 lg:h-9 xl:h-10",
  footer: "h-9 sm:h-10",
} as const;

export default function Logo({ size = "header", className = "" }: { size?: keyof typeof SIZES; className?: string }) {
  return (
    <span aria-label="PLAQUE PRO" className={`inline-flex items-center ${className}`}>
      <img
        src="/media/logo-plaque-pro-t-640.png"
        srcSet="/media/logo-plaque-pro-t-640.png 640w, /media/logo-plaque-pro-t-1280.png 1280w"
        sizes="(min-width: 1024px) 240px, 190px"
        width={640}
        height={108}
        alt="PLAQUE PRO"
        decoding="async"
        className={`${SIZES[size]} w-auto max-w-none`}
      />
    </span>
  );
}
