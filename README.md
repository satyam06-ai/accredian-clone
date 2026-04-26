# Accredian Enterprise — Next.js Clone

A pixel-close recreation of [enterprise.accredian.com](https://enterprise.accredian.com/) built with **Next.js 14 (App Router)**, **Tailwind CSS**, and a custom dark enterprise design system.

## 🚀 Live Demo

> Deploy to Vercel: [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=YOUR_REPO_URL)

---

## 📦 Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 14** | Framework — App Router, server components, API routes |
| **React 18** | UI library — hooks, client components |
| **Tailwind CSS** | Utility-first styling |
| **Google Fonts** | Playfair Display (display) + DM Sans (body) |
| **Next.js API Routes** | Lead capture backend endpoint |

---

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/accredian-enterprise.git
cd accredian-enterprise

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo directly at [vercel.com/new](https://vercel.com/new).

---

## 📁 Project Structure

```
accredian-enterprise/
├── app/
│   ├── layout.js         # Root layout with metadata
│   ├── page.js           # Home page — assembles all sections
│   ├── globals.css       # Design tokens, global styles, animations
│   └── api/
│       └── leads/
│           └── route.js  # Lead capture API endpoint
├── components/
│   ├── Navbar.jsx        # Sticky nav with mobile menu
│   ├── Hero.jsx          # Hero section with CTA + stats bar
│   ├── Stats.jsx         # Animated counter stats
│   ├── Features.jsx      # 8-feature grid with hover effects
│   ├── Programs.jsx      # Filterable program cards
│   ├── HowItWorks.jsx    # 3-step process section
│   ├── Testimonials.jsx  # Auto-rotating testimonial carousel
│   ├── LeadForm.jsx      # Lead capture form with validation
│   └── Footer.jsx        # Footer with links and social
├── public/               # Static assets
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🤖 AI Usage — Claude

This project was built with significant assistance from **Claude (Anthropic)**. Here's exactly what AI helped with and what was done manually:

### Where AI Helped

| Area | AI Contribution |
|---|---|
| **Component architecture** | Suggested sectioning strategy (Navbar, Hero, Stats, Features, Programs, HowItWorks, Testimonials, LeadForm, Footer) |
| **Content generation** | Generated feature descriptions, testimonial text, program names, and marketing copy based on the reference site |
| **Tailwind class combinations** | Suggested utility class patterns for glass morphism, gradient text, and card hover effects |
| **Animation patterns** | IntersectionObserver-based scroll animation setup |
| **API route structure** | Lead capture endpoint with validation logic |
| **CSS design tokens** | CSS variable system for colors, fonts, and spacing |

### What Was Modified / Added Manually (Conceptual)

- **Design direction**: Chose the dark navy + electric blue enterprise aesthetic (vs the original site's lighter design)
- **Animated counters**: Custom `Counter` component with easing logic
- **Category filter**: Interactive program filtering with state
- **Form validation**: Client-side validation with field-level error display
- **Auto-rotating testimonials**: Timer-based carousel with mini navigation cards
- **Responsive breakpoints**: Fine-tuned mobile/desktop layouts
- **Performance**: Used `'use client'` only where needed; server components by default

---

## ✅ Features Built

- [x] **Responsive Navbar** — sticky, mobile hamburger menu, scroll effect
- [x] **Hero Section** — animated headline, CTA buttons, university trust strip, stats bar
- [x] **Animated Stats** — IntersectionObserver-triggered number counters
- [x] **Features Grid** — 8 platform features with hover effects
- [x] **Program Library** — 6 programs with category filter tabs
- [x] **How It Works** — 3-step process with animated cards
- [x] **Testimonials Carousel** — auto-rotating with manual navigation
- [x] **Lead Capture Form** ⭐ (Bonus) — with client + server validation
- [x] **API Route** ⭐ (Bonus) — `/api/leads` POST endpoint to store submissions
- [x] **Footer** — multi-column links, social icons, partner logos

---

## 🔮 Improvements with More Time

1. **Database integration** — Connect lead form to PostgreSQL/MongoDB via Prisma or Mongoose
2. **Email notifications** — Trigger Resend/SendGrid email on new lead submission
3. **CMS integration** — Pull program data from Contentful or Sanity
4. **Authentication** — Add admin dashboard to view all leads
5. **Animations** — Add Framer Motion for more polished page transitions
6. **SEO** — Add structured data (JSON-LD), sitemap.xml, robots.txt
7. **Analytics** — Integrate Posthog or Mixpanel for conversion tracking
8. **A/B testing** — Test different hero headlines for conversion optimization
9. **i18n** — Add multi-language support for international enterprises
10. **Dark/Light toggle** — Allow users to switch themes

---

## 📄 License

MIT — Free to use and adapt.
