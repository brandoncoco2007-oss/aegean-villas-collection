# Aegean Villas Collection

A single-page marketing site for a boutique villa rental agency in Cyprus. Statically exported Next.js, no backend, no database.

## Stack

- Next.js 16 (App Router, static export)
- React 19, TypeScript
- Tailwind CSS v4
- shadcn/base-ui primitives, lucide-react icons
- Fraunces (display serif) + Inter (body sans) via `next/font/google`
- Netlify Forms for the enquiry form (no server code required)

## Local development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Build

```bash
npm run build
```

Outputs a static site to `out/`. This is what Netlify deploys (`netlify.toml` sets `publish = "out"`).

## Deploying

1. Push to a Git repository connected to Netlify, or drag the `out/` folder into Netlify's manual deploy UI.
2. Netlify reads `netlify.toml` automatically for the build command, publish directory, and security headers.
3. In Netlify's dashboard, enable **Forms** (Site settings → Forms) so the `enquiry` form defined in `EnquiryForm.tsx` starts capturing submissions — Netlify auto-detects it from the static HTML at build time.
4. Confirm the deployed site loads over HTTPS with a valid certificate (Netlify provisions this automatically) and that HTTP redirects to HTTPS.

## Manual steps before going live

- **Domain & DNS**: point the production domain at Netlify, enable auto-renewal on the domain registrar, and set up SPF/DKIM/DMARC if the domain sends email.
- **Netlify Forms notifications**: configure an email notification (Site settings → Forms → Form notifications) to `hello@aegeanvillas.com` so enquiries are actually seen.
- **Spam protection**: the form ships with an invisible honeypot field (`bot-field`). If spam becomes a problem, enable Netlify's reCAPTCHA 2 integration in the form settings — no code change needed.
- **Real content**: villa photography is currently sourced from Unsplash as placeholders. Replace with real, licensed photography of the actual properties before launch.
- **Google Search Console**: register the production domain for crawl/security alerts.
- **Error monitoring**: consider adding Sentry if the site grows more interactive.
- **Data retention**: the Privacy Policy states a 12-month retention period for enquiry data — make sure whoever manages the Netlify Forms inbox actually deletes submissions older than 12 months, since Netlify does not do this automatically.

## Project structure

```
src/
  app/
    page.tsx           Home page (assembles all sections)
    layout.tsx          Root layout, fonts, metadata
    privacy/page.tsx    Privacy Policy route
    thank-you/page.tsx  Form success page
  components/
    Nav.tsx              Sticky navigation
    Hero.tsx             Full-bleed hero
    Villas.tsx           Featured villas grid
    About.tsx            How We Work section
    Areas.tsx             Areas served
    Stays.tsx             Guest write-ups
    Enquiry.tsx / EnquiryForm.tsx   Contact form
    Contact.tsx           Phone/email block
    Footer.tsx
    PrivacyPolicy.tsx
    ui/                   Shared button/input/label/textarea primitives
  lib/
    villas.ts             Villa data shared between the grid and the form
```
