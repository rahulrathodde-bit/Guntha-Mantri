import { LegalPage } from "@/components/content/LegalPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "Privacy Policy | Guntha Mantri", description: "How Guntha Mantri collects, uses and protects personal data submitted through this website.", path: "/privacy-policy" });

export default function Page() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy"
      intro="How we collect, use and protect the personal data you share with us."
      sections={[
        { id: "who", heading: "Who we are", blocks: ["This website is operated by Guntha Mantri ([registered entity name and address to be inserted]). For privacy questions contact [privacy contact email]."] },
        { id: "collect", heading: "What we collect", blocks: [{ type: "ul", items: ["Details you submit in our forms: name, mobile number, email, location and property preferences, budget, land area, preferred visit date and message.", "Context of your enquiry: the page you submitted from, the property reference and campaign (UTM) parameters.", "Technical data such as IP address (used for spam and abuse prevention) and, if analytics is enabled, usage data collected through cookies."] }] },
        { id: "use", heading: "How we use it", blocks: [{ type: "ul", items: ["To respond to your enquiry, arrange site visits and call you back.", "To share land opportunities relevant to your stated requirement.", "To prevent spam and misuse of the website.", "To understand how the website is used, where analytics is enabled."] }, "We process your data on the basis of the consent you give when you submit a form, in line with the Digital Personal Data Protection Act, 2023."] },
        { id: "share", heading: "Sharing", blocks: ["We do not sell your data. We may share it with service providers who help us operate (for example email, CRM and hosting providers) under appropriate safeguards, and where required by law."] },
        { id: "retention", heading: "Retention", blocks: ["We keep enquiry data for as long as needed to respond and for a reasonable period afterwards, unless you ask us to delete it. [Retention period to be confirmed.]"] },
        { id: "rights", heading: "Your rights", blocks: ["You may ask to access, correct or erase your personal data, or withdraw consent, by writing to [privacy contact email]. Withdrawing consent does not affect processing already carried out."] },
        { id: "cookies", heading: "Cookies & analytics", blocks: ["If Google Analytics or Google Tag Manager is enabled, cookies may be used to measure website usage. [Describe the consent mechanism once analytics is configured.]"] },
        { id: "changes", heading: "Changes", blocks: ["We may update this policy. The current version will always be published on this page."] },
      ]}
    />
  );
}
