# Hawkeye Web Solutions — Official Agency Website

Premium one-page website built with React, TypeScript, Tailwind CSS, GSAP, React Bits (`Orb`, `SpotlightCard`), and Magic UI (`Particles`, `BorderBeam`).

## Central Configuration

All editable business information, social links, portfolio items, and copy live in:

- `src/config/siteConfig.ts`

Before launching to production, update the following fields in `src/config/siteConfig.ts`:

1. **Agency Logo (optional)**: Set `agency.logoImageUrl` to your custom logo asset path, or leave empty to use the built-in vector mark.
2. **Contact Details**:
   - `contact.email` — Business email address
   - `contact.whatsappNumber` — International digits-only WhatsApp number (e.g. `919876543210`)
   - `contact.whatsappDisplay` — Formatted display number
   - `contact.instagramUrl` & `contact.instagramHandle`
   - `contact.facebookUrl` & `contact.facebookHandle`
3. **Contact Form Backend (`contact.formEndpoint`)**:
   - Currently `formEndpoint` is `''` (frontend-only). When empty, the form validates all fields and presents a pre-filled **Send via WhatsApp** / **Open in Email App** handoff rather than faking a submission.
   - To enable direct form submissions, set `contact.formEndpoint` to a Formspree (`https://formspree.io/f/your-id`), Web3Forms, or custom `POST` JSON API URL.
4. **Portfolio Projects (`portfolio.projects`)**:
   - Currently includes four clearly labelled **Demo Projects** with desktop and mobile mockups in `public/portfolio/`.
   - Replace `title`, `category`, `description`, `desktopImage`, `mobileImage`, `liveUrl`, and set `isDemo: false` as live client launches are added.
5. **SEO Sitemap & Robots**:
   - Update the domain URL in `public/robots.txt` and `public/sitemap.xml`.

## Development

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run build
npm run lint
```

## Design & Spacing Standards

See [DESIGN_GUIDELINES.md](./DESIGN_GUIDELINES.md) for permanent website spacing rules and visual standards:

- **DON'T:** Create excessively large vertical gaps between sections or use unnecessary empty space to make a website appear longer.
- **DO:** Maintain consistent, intentional section spacing. Every section should connect naturally to the next, with a balanced rhythm and efficient use of screen space.

