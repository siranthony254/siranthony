# Sir Anthony â€” Personal Brand Site

A production-grade personal brand site for Sir Anthony â€” conversationalist and cultural thinker. Built with Next.js 14 App Router, TypeScript, Tailwind CSS, Framer Motion, and Sanity CMS.

---

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Framework  | Next.js 14 (App Router)             |
| Language   | TypeScript (strict)                 |
| Styling    | Tailwind CSS + custom design system |
| Animation  | Framer Motion                       |
| CMS        | Sanity v3                           |
| Fonts      | Cormorant Garamond + DM Sans        |
| Deployment | Vercel                              |

---

## Pages

| Route            | Description                                    |
|------------------|------------------------------------------------|
| `/`              | Home â€” hero, impact numbers, posts, services  |
| `/about`         | Biography, philosophy, timeline                |
| `/conversations` | All posts with category filter                |
| `/conversations/[slug]` | Individual post with PortableText body  |
| `/portfolio`     | Body of Work â€” essays, scripts, poetry, books |
| `/gallery`       | Photo collections                              |
| `/contact`       | Contact form + direct phone contacts           |
| `/studio`        | Sanity CMS (protected in production)           |

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` and fill in:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
SANITY_API_TOKEN=your_token
NEXT_PUBLIC_SITE_URL=https://siranthony.online
STUDIO_USERNAME=admin
STUDIO_PASSWORD=choose_a_strong_password
```

### 3. Create a Sanity project

1. Go to [sanity.io/manage](https://sanity.io/manage)
2. Create a new project â€” name it `sir-anthony`
3. Copy the Project ID into `.env.local`
4. Create a token with Read permissions â†’ copy into `SANITY_API_TOKEN`
5. Add `http://localhost:3000` to CORS origins in the Sanity dashboard

### 4. Run development server

```bash
npm run dev
```

Site: `http://localhost:3000`
Studio: `http://localhost:3000/studio`

---

## Content Management

The Sanity Studio at `/studio` manages all content:

### Conversations (Posts)
- Create posts with title, slug, category, body, featured image
- Mark posts as Featured to show on the home page
- Categories: Culture, Individual, Leadership, Education, Ideas, Family, Political Culture

### Body of Work
- **Intellectual Work** â€” essays, scripts, poetry, and books
- **Case Studies** â€” long-form accounts of cultural engagements

### Speaking & Training
- **Speaking Topics** â€” talk topics shown on the /speaking page (title, description, key points, audience, duration, format)
- **Testimonials** â€” shown on the home and /speaking pages

Website and digital services are not part of this brand. They are handled by
REALWINNERS DIGITAL (realwinners.co.ke); the old /work URL redirects there.


### Site Settings (singleton)
- Social media links, contact details, OG image, announcement banner

---

## Design System

### Colours
| Token        | Hex       | Usage                        |
|-------------|-----------|------------------------------|
| `navy`      | `#0D1B2A` | Primary background           |
| `gold`      | `#C9A84C` | Accent, highlights, links    |
| `gold-light`| `#E2C97A` | Hover states                 |
| `cream`     | `#F5F0E8` | Primary text                 |

### Typography
- **Display** â€” Cormorant Garamond (headings, quotes, large text)
- **Body** â€” DM Sans (paragraphs, labels, UI)

### Key CSS Classes
```css
.btn-gold      /* Primary CTA button */
.btn-ghost     /* Secondary outlined button */
.card-navy     /* Standard content card with hover */
.eyebrow       /* Small caps label above headings */
.gold-line     /* Decorative gold line element */
.section-pad   /* Standard section padding */
.container-site /* Max-width container */
.prose-navy    /* Blog post body styles */
```

---

## Adding Contact Form Email

The contact form at `/api/contact` is set up to log submissions. To send real emails, choose one option:

### Option A â€” Resend (recommended)
```bash
npm install resend
```
Uncomment the Resend block in `src/app/api/contact/route.ts` and add `RESEND_API_KEY` to `.env.local`.

### Option B â€” Nodemailer (Gmail)
```bash
npm install nodemailer @types/nodemailer
```
Uncomment the Nodemailer block and add `GMAIL_USER` and `GMAIL_PASS` to `.env.local`.

---

## Deployment to Vercel

### One-command deploy
```bash
npm install -g vercel
vercel
```

### Or connect via GitHub
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) â†’ Import project
3. Add all environment variables from `.env.example`
4. Deploy

### Environment variables needed on Vercel
All variables listed in `.env.example` must be added in Vercel's project settings.

---

## Sanity Studio Protection

The studio at `/studio` is protected in production with HTTP Basic Auth via `src/middleware.ts`.

Set `STUDIO_USERNAME` and `STUDIO_PASSWORD` in your Vercel environment variables.

---

## Replacing Placeholder Content

| File                                        | What to Replace                          |
|---------------------------------------------|------------------------------------------|
| `src/app/about/page.tsx`                    | Photo (remove placeholder, add Image)    |
| `public/og-image.jpg`                       | Add a 1200Ã—630px OG image               |
| `public/images/`                            | Add any static images needed            |
| Social links in `src/components/layout/Footer.tsx` | Update with real URLs            |
| Sanity Studio â†’ Site Settings               | All social links, email, phone          |

---

## File Structure

```
siranthony/
â”œâ”€â”€ src/
â”‚   â”œâ”€â”€ app/
â”‚   â”‚   â”œâ”€â”€ page.tsx                    # Home
â”‚   â”‚   â”œâ”€â”€ layout.tsx                  # Root layout
â”‚   â”‚   â”œâ”€â”€ not-found.tsx               # 404
â”‚   â”‚   â”œâ”€â”€ about/page.tsx
â”‚   â”‚   â”œâ”€â”€ conversations/
â”‚   â”‚   â”‚   â”œâ”€â”€ page.tsx                # Post index
â”‚   â”‚   â”‚   â””â”€â”€ [slug]/page.tsx         # Post detail
â”‚   â”‚   â”œâ”€â”€ speaking/page.tsx           # Speaking & Training
â”‚   â”‚   â”œâ”€â”€ contact/page.tsx
â”‚   â”‚   â”œâ”€â”€ studio/[[...tool]]/page.tsx # Sanity Studio
â”‚   â”‚   â””â”€â”€ api/
â”‚   â”‚       â”œâ”€â”€ contact/route.ts
â”‚   â”‚       â””â”€â”€ sitemap/route.ts
â”‚   â”œâ”€â”€ components/
â”‚   â”‚   â”œâ”€â”€ layout/
â”‚   â”‚   â”‚   â”œâ”€â”€ Navbar.tsx
â”‚   â”‚   â”‚   â””â”€â”€ Footer.tsx
â”‚   â”‚   â”œâ”€â”€ sections/
â”‚   â”‚   â”‚   â”œâ”€â”€ HeroSection.tsx
â”‚   â”‚   â”‚   â”œâ”€â”€ SignatureQuestion.tsx
â”‚   â”‚   â”‚   â”œâ”€â”€ FeaturedPosts.tsx
â”‚   â”‚   â”‚   â””â”€â”€ ContactForm.tsx
â”‚   â”‚   â””â”€â”€ ui/
â”‚   â”‚       â”œâ”€â”€ index.tsx               # AnimatedSection, GoldLine, etc.
â”‚   â”‚       â””â”€â”€ PortableTextRenderer.tsx
â”‚   â”œâ”€â”€ lib/
â”‚   â”‚   â”œâ”€â”€ sanity.ts
â”‚   â”‚   â”œâ”€â”€ queries.ts
â”‚   â”‚   â””â”€â”€ utils.ts
â”‚   â”œâ”€â”€ types/index.ts
â”‚   â”œâ”€â”€ styles/globals.css
â”‚   â””â”€â”€ middleware.ts
â”œâ”€â”€ sanity/
â”‚   â””â”€â”€ schemas/
â”‚       â”œâ”€â”€ index.ts
â”‚       â”œâ”€â”€ post.ts
â”‚       â”œâ”€â”€ author.ts
â”‚       â”œâ”€â”€ service.ts
â”‚       â”œâ”€â”€ speakingTopic.ts
â”‚       â”œâ”€â”€ testimonial.ts
â”‚       â””â”€â”€ siteSettings.ts
â”œâ”€â”€ sanity.config.ts
â”œâ”€â”€ next.config.ts
â”œâ”€â”€ tailwind.config.ts
â”œâ”€â”€ tsconfig.json
â”œâ”€â”€ vercel.json
â”œâ”€â”€ .env.example
â””â”€â”€ package.json
```

---

## The Brand

**Sir Anthony** â€” Conversationalist & Cultural Thinker

The brand is a cultural one, end to end. Sir Anthony works in three layers: **Cultural
Intelligence** (talks, panels, public conversations), **Cultural Training** (multi-session
work with organisations, campuses, and congregations), and **Cultural Architecture**
(long-term advisory, language, and deliberate culture design). There is no technology
or web-services offering in this brand.

*Who made you normal? That's the question. That's the work.*


