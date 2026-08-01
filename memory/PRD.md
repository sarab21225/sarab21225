# PRD — Travel with MrSingh

## Original Problem Statement
Modern, responsive, SEO-friendly immigration consultancy website "Travel with MrSingh". Founder: Mr Singh Greece (10+ yrs European experience, 6+ yrs helping people online). Provides information, consultation, document guidance & application assistance only — NOT government affiliated; legal disclaimers required. Pages: Home, About, Services (8 visa services), Blog, Consultation Booking, Contact, Privacy, Terms, Disclaimer, Cookie Policy, Refund Policy, Sitemap. SEO: schema.org, OG/Twitter cards, meta, canonical, breadcrumbs, robots.txt, sitemap.xml, 404, favicon.

## User Choices
- Live React full-stack website (not downloadable static ZIP)
- Placeholder pricing (no real payments)
- Hardcoded blog posts (no admin panel)
- Contact/newsletter/booking forms = VISUAL ONLY (toast feedback, no storage)
- Links: WhatsApp +3069477227835, Instagram @Mrsinghgreece, YouTube @travelwithmrsignh, email mrsinghvlog00@gmail.com

## Architecture
- Frontend-only React SPA (React Router). No backend/DB/auth used.
- framer-motion (scroll reveals) + lenis (smooth momentum scroll).
- Design: Playfair Display (serif headings) + Manrope (body) + JetBrains Mono; brand blue #0A4D9C, gold #D4AF37 accent, navy sections, light gray.
- All content editable in `/app/frontend/src/data/content.js`.
- SEO handled per-page via `SEO.jsx` (title/meta/OG/Twitter/canonical/JSON-LD). robots.txt + sitemap.xml + favicon.svg in `/public`.

## User Personas
- Visa applicants (tourist/study/work/Schengen) seeking trustworthy guidance.
- Followers of Mr Singh's social channels wanting consultations.

## Implemented (Dec 2025)
- All 12 pages + service detail + blog post detail + 404 + sitemap.
- Home: hero, stats, marquee, why-choose-us, immigration updates, 8 services, testimonials, latest blog, social strip, FAQ, CTA, newsletter.
- 8 service detail pages (overview/benefits/process/pricing placeholder/book CTA).
- Blog with search + category filter + popular sidebar + post detail (author box, social share, related).
- Booking: 3 packages, shadcn calendar, package select, visual form + payment placeholder + FAQ.
- Contact: visual form, channels, business hours, map iframe.
- 5 legal pages (GDPR/Google-compliant text, disclaimer "not affiliated").
- Tested: 40/40 frontend checks PASS, no console errors.

## Backlog / Next
- P1: Real booking scheduling + payments (Stripe) when user goes live.
- P1: Newsletter/contact submissions stored + email notifications (Resend).
- P2: Simple admin panel to add/edit blog posts.
- P2: Multi-language (Greek/English) support.
