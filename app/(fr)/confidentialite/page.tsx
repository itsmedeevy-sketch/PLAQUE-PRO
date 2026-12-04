import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/config";

export const metadata: Metadata = { title: "Politique de confidentialité", alternates: { canonical: "/confidentialite" } };

export default function Page() {
  return (
    <LegalPage title="Politique de confidentialité" updated="[À COMPLÉTER]">
      <section><h2>Cadre légal</h2><p>Vos données personnelles sont traitées conformément à la loi marocaine n° 09-08 relative à la protection des personnes physiques à l&apos;égard du traitement des données à caractère personnel. Autorité de contrôle : Commission Nationale de contrôle de la protection des Données à caractère Personnel (CNDP). Déclaration / autorisation CNDP : [À COMPLÉTER : n° de récépissé].</p></section>
      <section><h2>Responsable du traitement</h2><p>[À COMPLÉTER : identité et coordonnées]{SITE.email ? ` — ${SITE.email}` : ""}.</p></section>
      <section><h2>Données collectées via le formulaire</h2><ul><li>Nom de la structure, nom du contact, activité, ville ;</li><li>Téléphone et, facultativement, e-mail ;</li><li>Nombre estimé de véhicules et message libre.</li></ul><p><strong>Nous ne collectons jamais, via ce site, de CIN, de carte grise ni de numéro d&apos;immatriculation.</strong> Les documents nécessaires à la vérification sont transmis, après prise de contact, par un canal sécurisé convenu avec vous.</p></section>
      <section><h2>Finalités et base</h2><p>Traiter votre commande ou votre demande professionnelle et vous recontacter. Base : votre consentement, donné en cochant la case du formulaire.</p></section>
      <section><h2>Conservation</h2><p>[À COMPLÉTER : durée, ex. 12 mois après le dernier contact], puis suppression.</p></section>
      <section><h2>Destinataires</h2><p>L&apos;équipe PLAQUE PRO, qui fabrique les plaques, dans la limite du nécessaire. [À COMPLÉTER : sous-traitants techniques : hébergeur, outil de réception des demandes].</p></section>
      <section><h2>WhatsApp</h2><p>Les boutons WhatsApp ouvrent l&apos;application WhatsApp avec un message prérempli ne contenant aucune donnée personnelle. Vos échanges ensuite sont régis par les conditions de WhatsApp.</p></section>
      <section><h2>Cookies et mesure d&apos;audience</h2><p>Les cookies de mesure d&apos;audience ne sont déposés qu&apos;avec votre consentement et peuvent être refusés ou retirés à tout moment via « Gérer mes cookies » en bas de page. Sans eux, le site fonctionne de la même manière.</p></section>
      <section><h2>Vos droits</h2><p>Vous disposez d&apos;un droit d&apos;accès, de rectification et d&apos;opposition (art. 7 à 9 de la loi 09-08). Pour l&apos;exercer : [À COMPLÉTER : e-mail dédié].</p></section>
    </LegalPage>
  );
}
