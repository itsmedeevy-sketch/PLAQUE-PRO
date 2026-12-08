import { PRODUCTS } from "@/lib/catalog";
import { TRUTH } from "@/lib/config";
import { getDict, type Lang } from "@/lib/i18n";
import { media } from "@/lib/media";
import ProductCard from "./ProductCard";
import Reveal from "./motion/Reveal";

export default function Models({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <section id="modeles" className="section section-edge bg-midnight" aria-labelledby="modeles-title">
      <div className="container-x">
        <Reveal>
          <h2 id="modeles-title" className="max-w-2xl text-h2 font-extrabold">{t.models.title}</h2>
          <p className="mt-4 max-w-2xl text-xl text-ash">{t.models.intro}</p>
        </Reveal>
        <div className={`mt-12 grid gap-8 ${PRODUCTS.length > 1 ? "lg:grid-cols-3" : "mx-auto max-w-5xl"}`}>
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} index={i} product={p} image={p.image ?? media(`plaque-${p.id}`)} price={TRUTH.pricingConfirmed ? p.price : undefined} />
          ))}
        </div>
        {!TRUTH.pricingConfirmed && <p className="mt-8 text-ash">{t.models.priceNote}</p>}
      </div>
    </section>
  );
}
