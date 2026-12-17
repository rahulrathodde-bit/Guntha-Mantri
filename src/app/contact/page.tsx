import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { EnquiryButton } from "@/components/forms/EnquiryButton";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { site, tel, whatsappLink, whatsappDisplay, PLACEHOLDER } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Guntha Mantri | Enquire About Land in Mumbai 3.0 & Navi Mumbai",
  description: "Enquire about land, book a site visit or request a callback. Reach Guntha Mantri by phone, WhatsApp, email or the enquiry form.",
  path: "/contact",
});

export default function ContactPage() {
  const wa = whatsappLink("Hello Guntha Mantri, I have an enquiry about land.");
  const rows = [
    { icon: Phone, label: "Phone", value: site.contact.phone, href: tel() },
    { icon: MessageCircle, label: "WhatsApp", value: site.contact.whatsapp ? whatsappDisplay() : "", href: wa },
    { icon: Mail, label: "Email", value: site.contact.email, href: site.contact.email ? `mailto:${site.contact.email}` : "" },
    { icon: MapPin, label: "Office address", value: site.contact.address, href: "" },
    { icon: Clock, label: "Business hours", value: site.contact.hours, href: "" },
  ];
  return (
    <>
      <PageHero crumbs={[{ name: "Contact", path: "/contact" }]} eyebrow="Contact us" title="Let's talk about land." lede="Ask about a listing, share your requirement or book a site visit. An advisor will respond on the channel you prefer." image="/img/photos/navi-mumbai-nerul.jpg" />
      <section className="py-16 sm:py-24">
        <div className="container-lux grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <ul className="divide-y divide-soft border-y border-soft">
              {rows.map((r) => (
                <li key={r.label} className="flex gap-4 py-5">
                  <r.icon className="mt-1 h-5 w-5 shrink-0 text-gold-700" aria-hidden />
                  <div>
                    <p className="label">{r.label}</p>
                    {r.value ? (
                      r.href ? <a href={r.href} className="mt-1 block font-semibold text-navy hover:text-gold-700" {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{r.value}</a> : <p className="mt-1 font-semibold text-navy">{r.value}</p>
                    ) : (
                      <p className="mt-1 text-muted italic">{PLACEHOLDER}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <EnquiryButton formType="site-visit">Book a Site Visit</EnquiryButton>
              <EnquiryButton variant="outline-dark" formType="callback">Request a Callback</EnquiryButton>
            </div>
          </div>
          <div className="bg-white p-6 shadow-[var(--shadow-card)] sm:p-10 lg:col-span-8">
            <h2 className="font-display text-3xl">Send an enquiry</h2>
            <p className="mt-2 mb-8 text-sm text-muted">Fields marked * are required. We typically respond within one business day.</p>
            <EnquiryForm formType="contact" />
          </div>
        </div>
      </section>
      <section className="pb-20">
        <div className="container-lux">
          <h2 className="font-display text-3xl">Find us</h2>
          <div className="mt-6">
            {site.contact.mapQuery ? (
              <MapEmbed lat={0} lng={0} label="Guntha Mantri office" googleQuery={site.contact.mapQuery} approximate={false} />
            ) : (
              <>
                <MapEmbed lat={19.033} lng={73.0297} zoom={11} label="Navi Mumbai" />
                <p className="mt-2 text-xs text-muted">Office location to be confirmed. Map shows Navi Mumbai.</p>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
