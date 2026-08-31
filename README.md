# Snack Zone — Rawalpindi ka Favourite Fast Food

A fast food restaurant website built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

---

## About the Project

Snack Zone is a fast food court located in Satellite Town, Rawalpindi — opposite Noor Mobile Plaza on 6th Road. This website showcases the menu, location, booking, and contact information for the restaurant.

**Live address:** 6th Rd, opposite Noor Mobile Plaza, Satellite Town, Rawalpindi, 43600  
**Phone:** 0310 6653966  
**Hours:** Opens 3pm daily, 7 days a week  
**Rating:** 5.0 ⭐ on Google Reviews

---

## Tech Stack

| Technology | Version |
|---|---|
| Next.js | 16.3.3 |
| React | 19.2.8 |
| TypeScript | ^5 |
| Tailwind CSS | ^4 |
| Lucide React | ^1.34.0 |

---

## Project Structure

```
snackzone/
├── app/
│   ├── about/          # About Us page
│   ├── booking/        # Book an Event page
│   ├── contact/        # Contact page
│   ├── location/       # Location & map page
│   ├── menu/           # Full menu page
│   ├── globals.css     # Global styles & Tailwind config
│   ├── layout.tsx      # Root layout (Navbar + Footer)
│   └── page.tsx        # Home page
├── components/
│   ├── Navbar.tsx      # Sticky navbar with mobile sidebar
│   └── Footer.tsx      # Footer with links, contact & socials
├── public/
│   ├── about.webp      # About page hero image
│   └── images/         # SVG illustrations
├── img/                # Source image assets
└── next.config.ts      # Next.js config
```

---

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, menu highlights, reviews, location info |
| `/about` | About Us — story, stats, food categories |
| `/menu` | Full menu with all items and prices |
| `/location` | Map, address, and directions |
| `/booking` | Book a private or corporate event |
| `/contact` | Contact form and details |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

---

## Key Features

- **Responsive design** — works on mobile, tablet, and desktop
- **Sticky navbar** with mobile sidebar drawer
- **Animated ticker/marquee** on hero and about pages
- **Reviews carousel** on the home page
- **WhatsApp integration** — direct chat link to the restaurant
- **Google Maps** link for directions
- **Event booking** page for corporate/private events
- **Hydration-safe** — `suppressHydrationWarning` on body to handle browser extensions

---

## Socials

- WhatsApp: [wa.me/923106653966](https://wa.me/923106653966)
- TikTok: [@abdulnrclw](https://tiktok.com/@abdulnrclw)
