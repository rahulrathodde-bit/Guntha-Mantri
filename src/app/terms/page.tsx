import { LegalPage } from "@/components/content/LegalPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "Terms & Conditions | Guntha Mantri", description: "Terms governing the use of the Guntha Mantri website and its content.", path: "/terms" });

export default function Page() {
  return (
    <LegalPage
      title="Terms & Conditions"
      path="/terms"
      intro="The terms on which you may use this website."
      sections={[
        { id: "use", heading: "Use of this website", blocks: ["By using this website you agree to these terms. The website is provided for general information about land opportunities and related topics."] },
        { id: "no-offer", heading: "No offer or advice", blocks: ["Content on this website is not an offer, a contract or legal, financial or tax advice. Any transaction is subject to a separate written agreement, verification of documents and independent advice."] },
        { id: "listings", heading: "Listings", blocks: ["Listing details are provided in good faith and may change without notice. Records marked as demonstration listings are illustrative only and are not available for sale. Availability, price, area, classification and approvals must be verified from original documents."] },
        { id: "ip", heading: "Intellectual property", blocks: ["The Guntha Mantri name, logo, text and design are owned by or licensed to Guntha Mantri. Do not reproduce them without permission."] },
        { id: "liability", heading: "Limitation of liability", blocks: ["To the extent permitted by law, Guntha Mantri is not liable for any loss arising from reliance on information on this website without independent verification."] },
        { id: "law", heading: "Governing law", blocks: ["These terms are governed by the laws of India. [Jurisdiction to be confirmed, e.g. courts at Mumbai / Navi Mumbai.]"] },
      ]}
    />
  );
}
