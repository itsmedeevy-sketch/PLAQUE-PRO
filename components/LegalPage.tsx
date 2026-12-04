import type { ReactNode } from "react";

export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <div className="container-x max-w-3xl pb-24 pt-32 sm:pt-40">
      <p className="eyebrow mb-4">Informations légales</p>
      <h1 className="text-h2 font-extrabold">{title}</h1>
      <p className="mt-4 text-ash">Dernière mise à jour : {updated}</p>
      <p role="note" className="mt-8 rounded-2xl border border-lime/40 bg-lime/[0.07] p-4 text-base">
        Document type : les mentions <strong className="text-lime">[À COMPLÉTER]</strong> doivent être renseignées avec les informations réelles de l&apos;exploitant, puis le texte validé par un conseil juridique avant mise en ligne.
      </p>
      <div className="mt-10 space-y-8 text-white/85 [&_a]:font-bold [&_a]:text-lime [&_a]:underline [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:text-white [&_li]:ml-5 [&_li]:list-disc">{children}</div>
    </div>
  );
}
