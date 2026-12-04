import "@fontsource-variable/manrope";
import "@fontsource-variable/cairo";
import "./globals.css";

export const metadata = { title: "404 — PLAQUE PRO", robots: { index: false } };

// 404 globale (deux layouts racine) : bilingue FR / AR.
export default function GlobalNotFound() {
  return (
    <html lang="fr">
      <body>
        <div className="container-x grid min-h-[100svh] place-items-center py-24 text-center">
          <div>
            <p className="eyebrow mb-4">404</p>
            <h1 className="text-h2 font-extrabold">Cette page n&apos;existe pas.</h1>
            <p lang="ar" dir="rtl" className="mt-3 text-xl text-ash">هذه الصفحة غير موجودة.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="/" className="inline-flex min-h-[3.25rem] items-center justify-center rounded-full border-2 border-lime bg-lime px-7 py-3.5 text-base font-bold text-midnight hover:bg-white hover:border-white">Retour à l&apos;accueil</a>
              <a href="/ar" lang="ar" className="inline-flex min-h-[3.25rem] items-center justify-center rounded-full border-2 border-white/30 px-7 py-3.5 text-base font-bold hover:border-lime hover:text-lime">العودة إلى الرئيسية</a>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
