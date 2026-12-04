import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Mentions légales", alternates: { canonical: "/mentions-legales" } };

export default function Page() {
  return (
    <LegalPage title="Mentions légales" updated="[À COMPLÉTER]">
      <section><h2>Éditeur du site</h2><p>PLAQUE PRO (nom provisoire) — [À COMPLÉTER : raison sociale, forme juridique, capital, adresse du siège, RC, ICE, IF, patente].<br />Contact : [À COMPLÉTER : e-mail, téléphone].</p></section>
      <section><h2>Directeur de la publication</h2><p>[À COMPLÉTER]</p></section>
      <section><h2>Hébergement</h2><p>[À COMPLÉTER : nom et adresse de l&apos;hébergeur].</p></section>
      <section><h2>Activité</h2><p>PLAQUE PRO fabrique directement des plaques d&apos;immatriculation marocaines. [À COMPLÉTER : forme juridique, RC/ICE, atelier de fabrication et références d&apos;habilitation, uniquement si vérifiées]. Aucune certification ou agrément n&apos;est revendiqué sans justificatif.</p></section>
      <section><h2>Propriété intellectuelle</h2><p>Les marques, textes, visuels et éléments graphiques du site sont protégés. Toute reproduction sans autorisation est interdite. Les plaques représentées sont des spécimens illustratifs.</p></section>
    </LegalPage>
  );
}
