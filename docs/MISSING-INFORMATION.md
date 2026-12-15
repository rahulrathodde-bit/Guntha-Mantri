# Business information still required

The site is built so that nothing unconfirmed is shown as fact. Anything below that is missing shows as "To be confirmed", is hidden, or is clearly marked as a demonstration.

## 1. Company and legal (highest priority)
- [ ] Registered legal entity name, and how "Guntha Mantri" relates to Land Banker (brand, division, separate company?)
- [ ] Business role for the site copy: advisor, owner, developer, aggregator or intermediary (`NEXT_PUBLIC_BUSINESS_ROLE`). Default is advisor.
- [ ] MahaRERA agent and/or project registration numbers, if any
- [ ] GSTIN / CIN, if they should be displayed
- [ ] Legal review of Privacy Policy, Terms and Disclaimer (currently marked "Draft for legal review")

## 2. Contact details (please confirm; these came from the old brochure and are NOT yet on the site)
- [ ] Phone: 9594 300 900? Landline: 022 4602 6999?
- [ ] WhatsApp number (is it 9594 300 900?)
- [ ] Email: info@landbanker.co.in?
- [ ] Office address: 1308 Ellora Fiesta, near Juinagar station, Navi Mumbai? Plus a map pin and office hours
- [ ] Social media links

## 3. Property inventory
- [ ] Real listings to replace the 8 demo records: title, location, survey/gat number (if public), area, land use (NA / agricultural / etc.), price or "on request", status, key documents available
- [ ] For each listing: who owns it and in what capacity you offer it
- [ ] Licensed photos and drone footage of actual parcels (no AI images of inventory)
- [ ] Brochure PDF(s) for the brochure download form

## 4. People and track record
- [ ] Leadership names, photos and bios (Dr. Shrikrishna Rathod's bio and title to be confirmed)
- [ ] Verified milestones (years in business, acres advised, etc.) with evidence
- [ ] Real client testimonials with written consent (the section is hidden until then)

## 5. Accounts and credentials
- [ ] Domain name and hosting choice (Vercel recommended)
- [ ] Lead delivery: Supabase project, or Resend API key + recipient email, or CRM webhook URL
- [ ] WhatsApp Business number (and Cloud API access if automated replies are wanted)
- [ ] GA4 measurement ID and/or GTM container ID
- [ ] Cloudflare Turnstile keys (spam protection)
- [ ] Google Search Console and Google Business Profile access

## 6. Brand
- [ ] Final logo choice (option A is in the build now)
- [ ] Whether the old Marathi wordmark "गुंठामंत्री" should also appear
- [ ] Hero video (licensed) if wanted, set via `NEXT_PUBLIC_HERO_VIDEO_URL`
