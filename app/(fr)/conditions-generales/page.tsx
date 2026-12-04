import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Conditions générales", alternates: { canonical: "/conditions-generales" } };

export default function Page() {
  return (
    <LegalPage title="Conditions générales" updated="[À COMPLÉTER]">
      <section><h2>1. Objet</h2><p>Les présentes conditions encadrent les demandes de plaques d&apos;immatriculation effectuées auprès de PLAQUE PRO (nom provisoire).</p></section>
      <section><h2>2. Déroulement</h2><p>La demande est cadrée avec vous, puis les informations et documents sont vérifiés avant toute fabrication. PLAQUE PRO peut refuser ou suspendre une fabrication si les informations ne correspondent pas aux documents officiels ou si la demande n&apos;est pas conforme à la réglementation.</p></section>
      <section><h2>3. Numéro d&apos;immatriculation</h2><p>Le numéro est attribué officiellement. PLAQUE PRO ne permet ni de choisir, ni de générer, ni de personnaliser librement une immatriculation. Les aperçus du site sont des spécimens illustratifs.</p></section>
      <section><h2>4. Prix</h2><p>Le prix est communiqué avant toute fabrication, après validation de votre demande. [À COMPLÉTER : devise, taxes, moyens de paiement, acompte éventuel].</p></section>
      <section><h2>5. Délais et livraison</h2><p>Les délais et modalités (retrait, livraison, pose) dépendent de votre zone et sont confirmés à la validation. Ils sont indicatifs tant qu&apos;ils ne sont pas confirmés par écrit. [À COMPLÉTER].</p></section>
      <section><h2>6. Rétractation et réclamations</h2><p>[À COMPLÉTER selon la réglementation applicable, notamment pour les produits fabriqués sur mesure : conditions de rétractation, retours, réclamations].</p></section>
      <section><h2>7. Droit applicable</h2><p>Droit marocain. [À COMPLÉTER : juridiction compétente].</p></section>
    </LegalPage>
  );
}
