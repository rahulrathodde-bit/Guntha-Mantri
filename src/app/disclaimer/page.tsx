import { LegalPage } from "@/components/content/LegalPage";
import { buildMetadata } from "@/lib/seo";
import { photoList } from "@/content/photos";

export const metadata = buildMetadata({ title: "Disclaimer | Guntha Mantri", description: "Important information about listings, infrastructure references, images and investment risk on the Guntha Mantri website.", path: "/disclaimer" });

export default function Page() {
  return (
    <LegalPage
      title="Disclaimer"
      path="/disclaimer"
      intro="Please read this before relying on anything on this website."
      sections={[
        { id: "general", heading: "General information only", blocks: ["Information on this website is general in nature. It is not legal, financial or investment advice and should not be relied on without independent verification and professional advice."] },
        { id: "role", heading: "Our role", blocks: ["Unless a listing states otherwise, Guntha Mantri does not claim to own the land shown. The seller and our role in each transaction are disclosed on the listing or on request."] },
        { id: "returns", heading: "No guaranteed returns", blocks: ["Land values can rise or fall. Guntha Mantri does not promise or guarantee returns, appreciation, rental income or freedom from risk. Past trends do not predict future results."] },
        { id: "infra", heading: "Infrastructure and planning references", blocks: ["References to airports, bridges, rail, highways, KSC New Town, NAINA or other projects describe publicly reported plans or facilities. Plans can be delayed, changed or cancelled, and proximity to a project or planning area does not mean a parcel benefits from it or is included in it."] },
        { id: "approvals", heading: "Approvals and documents", blocks: ["Nothing on this website should be read as a statement that land is approved, legally clear or government-sanctioned unless the specific document is identified on the listing. Always verify the 7/12 extract or property card, title, classification, zoning and any approvals with the issuing authority and your lawyer."] },
        { id: "images", heading: "Images", blocks: ["Photographs of landmarks such as Atal Setu and the Navi Mumbai skyline show those places. Other photographs are representative of the kind of land or landscape described and are labelled \"Representative photo\". They do not show a specific listed parcel unless the listing says so.", "Photo credits (Unsplash License): " + photoList.map((p) => `${p.place}, ${p.credit}`).join("; ") + "."] },
        { id: "demo", heading: "Demonstration listings", blocks: ["Listings marked 'Demo listing' are sample records used to show the website's features. They are not real inventory and their figures are illustrative."] },
      ]}
    />
  );
}
