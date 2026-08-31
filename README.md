# D&E Assistance — Landing Page

> **Engineer it right. The first time.**
> Een premium, conversiegerichte landingspagina voor D&E Assistance, gericht op
> toonaangevende technologiebedrijven.

![Preview](public/og-image.png)

---

## Inhoud

- [Over dit project](#over-dit-project)
- [Tech stack](#tech-stack)
- [Lokaal draaien](#lokaal-draaien)
- [Naar GitHub pushen](#naar-github-pushen)
- [Deployen op Vercel](#deployen-op-vercel)
- [Projectstructuur](#projectstructuur)
- [Aanpassen](#aanpassen)
- [Checklist voor livegang](#checklist-voor-livegang)

---

## Over dit project

Een volledige, responsieve one-page website met:

| Sectie | Inhoud |
| --- | --- |
| **Navbar** | Sticky, glassmorphism bij scrollen, mobiele drawer |
| **Hero** | Animated headline, gesimuleerde product-UI, floating cards |
| **Social proof** | Logo's + count-up statistieken |
| **Features** | 6 kernfunctionaliteiten met staggered scroll reveal |
| **Product showcase** | Interactieve tabs met animerende grafieken |
| **Benefits** | Afwisselende layout met grote kerncijfers |
| **Testimonials** | Carousel met dot-navigatie |
| **Pricing** | Seat-selector (1 → 100+), maand/jaar-abonnement, showcase & try-out |
| **FAQ** | Uitklapbare accordeon |
| **CTA** | Full-bleed gradient call-to-action |
| **Footer** | Merk, sociale links, 4 linkkolommen |

**Kernboodschap:** efficiëntie tijdens engineeringtaken, first-time-right design en
begeleiding voor junior designers.

---

## Tech stack

- **React 19** + **TypeScript**
- **Vite 7** (build tool)
- **Tailwind CSS 4** (styling)
- **Framer Motion** (animaties)
- **Lucide React** (iconen)

---

## Lokaal draaien

Vereist: **Node.js 20 of hoger** (zie `.nvmrc`).

```bash
# 1. Repository klonen
git clone https://github.com/<jouw-gebruikersnaam>/de-assistance-landing.git
cd de-assistance-landing

# 2. Dependencies installeren
npm install

# 3. Development server starten
npm run dev
```

Open vervolgens **http://localhost:5173** in je browser.

### Beschikbare commando's

| Commando | Omschrijving |
| --- | --- |
| `npm run dev` | Start de development server met hot reload |
| `npm run build` | Bouwt de productieversie naar `dist/` |
| `npm run preview` | Bekijk de productiebuild lokaal |

---

## Naar GitHub pushen

Als je nog geen Git-repository hebt:

```bash
# Git initialiseren
git init
git add .
git commit -m "Initial commit: D&E Assistance landing page"

# Koppelen aan je GitHub-repository
git branch -M main
git remote add origin https://github.com/<jouw-gebruikersnaam>/de-assistance-landing.git
git push -u origin main
```

> **Let op:** `node_modules/` en `dist/` worden automatisch genegeerd via `.gitignore`.
> Deze hoef je dus niet mee te committen.

---

## Deployen op Vercel

### Optie A — Via de Vercel website (aanbevolen, geen terminal nodig)

1. Ga naar **[vercel.com/new](https://vercel.com/new)** en log in met je GitHub-account.
2. Klik op **Import Git Repository** en selecteer je repository.
3. Vercel detecteert automatisch de instellingen dankzij `vercel.json`:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Klik op **Deploy**.
5. Na circa 1 minuut staat de site live op
   `https://<projectnaam>.vercel.app`.

### Optie B — Via de Vercel CLI

```bash
# Vercel CLI installeren
npm i -g vercel

# Inloggen
vercel login

# Preview-deployment
vercel

# Productie-deployment
vercel --prod
```

### Automatische deployments

Zodra de repository gekoppeld is, gebeurt het volgende automatisch:

- **Push naar `main`** → nieuwe **productie**-deployment
- **Push naar andere branch** → **preview**-deployment met eigen URL
- **Pull request** → Vercel plaatst automatisch een preview-link in de PR

Zo kan iedereen de wijzigingen bekijken vóórdat ze live gaan.

### Eigen domein koppelen

1. Ga in Vercel naar **Project → Settings → Domains**.
2. Voeg je domein toe, bijvoorbeeld `www.de-assistance.com`.
3. Zet de DNS-records zoals Vercel aangeeft (meestal een `CNAME` naar
   `cname.vercel-dns.com`).
4. Het SSL-certificaat wordt automatisch aangemaakt.

---

## Projectstructuur

```
.
├── .github/workflows/ci.yml    # Automatische buildcontrole bij elke push
├── public/
│   ├── favicon.svg             # Browser-icoon
│   ├── og-image.png            # Social media preview
│   ├── robots.txt              # Zoekmachine-instructies
│   └── site.webmanifest        # PWA-manifest
├── src/
│   ├── components/             # Alle secties van de pagina
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── SocialProof.tsx
│   │   ├── Features.tsx
│   │   ├── ProductShowcase.tsx
│   │   ├── Benefits.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Pricing.tsx
│   │   ├── FAQ.tsx
│   │   ├── CTA.tsx
│   │   └── Footer.tsx
│   ├── hooks/
│   │   ├── useScrollReveal.ts  # Scroll-geactiveerde animaties
│   │   └── useCountUp.ts       # Oplopende cijferanimatie
│   ├── utils/cn.ts             # Tailwind class-helper
│   ├── App.tsx                 # Hoofdcomponent
│   ├── index.css               # Designsysteem & animaties
│   └── main.tsx                # Entry point
├── index.html                  # HTML-shell met SEO-metatags
├── vercel.json                 # Vercel-configuratie
└── package.json
```

---

## Aanpassen

### Kleuren

Alle merkkleuren staan centraal in `src/index.css` onder `@theme`:

```css
--color-brand-500: #3366ff;   /* Primaire merkkleur */
--color-accent-500: #8b5cf6;  /* Accentkleur (violet) */
```

### Teksten

Elke sectie heeft bovenin een array met de inhoud. Bijvoorbeeld in
`src/components/Pricing.tsx` pas je de `plans`-array aan, en in
`src/components/FAQ.tsx` de `faqs`-array.

### Prijzen toevoegen

De pricingsectie toont bewust **geen** prijzen — de nadruk ligt op het aanvragen van
een showcase of try-out. Wil je toch bedragen tonen, voeg dan een veld toe aan de
`plans`-array in `src/components/Pricing.tsx` en render dit in het
"Subscription"-blok.

---

## Checklist voor livegang

Vervang de placeholder-URL's vóórdat je echt live gaat:

- [ ] In `index.html`: vervang alle `https://de-assistance.vercel.app/` door je
      echte domein (canonical, `og:url`, `og:image`, `twitter:image`).
- [ ] In `public/robots.txt`: pas de sitemap-URL aan.
- [ ] Vervang de logo's in `src/components/SocialProof.tsx` door echte klantlogo's
      (alleen met toestemming).
- [ ] Controleer of de testimonials en cijfers overeenkomen met de werkelijkheid.
- [ ] Koppel de CTA-knoppen aan een echt formulier of boekingssysteem
      (bijvoorbeeld Calendly of HubSpot).

---

## Licentie

Dit project is bedoeld voor gebruik door D&E Assistance. Alle rechten voorbehouden.
