# Vishal Garments

Premium men's fashion store website for **Vishal Garments** in Shikohabad, Uttar Pradesh.

Built with **Next.js 16 (App Router)**, **Tailwind CSS**, and **JSON dummy data** — fully decoupled from the future Python backend.

## Tech Stack

- **Next.js 16+** (App Router, Turbopack)
- **React 19**
- **Tailwind CSS 3**
- **Lucide React** (icons)
- **JSON** for all dummy data

## Project Structure

```text
vishal-garments/
├── app/
│   ├── page.jsx              # Homepage
│   ├── products/page.jsx     # Products page
│   ├── reviews/page.jsx      # Reviews page
│   ├── about/page.jsx        # About page
│   ├── contact/page.jsx      # Contact page
│   ├── layout.jsx            # Root layout
│   └── globals.css           # Global styles
│
├── components/
│   ├── Navbar.jsx            # Sticky navbar with mobile menu
│   ├── Hero.jsx              # Hero section
│   ├── Categories.jsx        # Category grid
│   ├── Products.jsx          # Products with search & filter
│   ├── ProductCard.jsx       # Product card
│   ├── Reviews.jsx           # Reviews with rating distribution
│   ├── WhyChooseUs.jsx       # Store features
│   ├── Gallery.jsx           # Image gallery with lightbox
│   ├── PopularTimes.jsx      # Busy hours chart
│   ├── StoreInfo.jsx         # Store info & map
│   ├── Contact.jsx           # Contact form
│   ├── Footer.jsx            # Footer
│   └── ScrollReveal.jsx      # Scroll animation wrapper
│
├── data/
│   ├── store.json            # Store info
│   ├── products.json         # Product catalog
│   ├── reviews.json          # Customer reviews
│   └── categories.json       # Product categories
│
├── public/
│   └── images/               # Local images (optional)
│
├── package.json
├── tailwind.config.js
└── next.config.mjs
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Data Architecture

All data lives in `data/*.json` files. Components import directly from these files:

```js
import productsData from "@/data/products.json";
```

### Future Python Backend

When the Python backend (Django/FastAPI + PostgreSQL) is ready, swap the JSON imports for API calls without redesigning the UI:

```js
// Before (JSON)
const products = productsData;

// After (API)
const response = await fetch("/api/products");
const products = await response.json();
```

## Features

- ✅ Sticky navbar with mobile hamburger menu
- ✅ Hero with Hindi + English branding
- ✅ Product search & category filtering
- ✅ Product cards with ratings, prices, availability
- ✅ Customer reviews with star distribution
- ✅ Store info, hours, phone, Instagram
- ✅ Google Maps directions button
- ✅ Image gallery with lightbox
- ✅ Popular times chart
- ✅ Contact form
- ✅ Scroll reveal animations
- ✅ Fully responsive (mobile → desktop)
- ✅ Premium white/black/gold fashion aesthetic

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with all sections |
| `/products` | Full product catalog with search & filters |
| `/reviews` | All customer reviews |
| `/about` | Store story & stats |
| `/contact` | Contact form & info |