# Nexmart - Premium Multi-Vendor E-commerce Platform

Nexmart means **Next Generation Marketplace**. It is an English-only marketplace project designed around Japanese-level commerce quality: clear information, strong trust signals, fast discovery, consistent product presentation, and professional customer, seller, and admin workflows.

## Project Highlights

- Large multi-category product catalog with uploaded and processed product photography
- Responsive customer marketplace for desktop, tablet, Android, and iPhone layouts
- Multi-vendor seller operations and marketplace administration dashboards
- Search, category discovery, filters, wishlist, cart, checkout, orders, and tracking
- Detailed product pages with specifications, reviews, seller trust, and recommendations
- Premium department banners, promotional campaigns, product rails, and curated collections
- Test checkout flow with multiple simulated payment methods
- AI shopping assistant and recommendation placeholders

## Customer Marketplace

- Homepage with announcement bar, professional header, category navigation, hero campaigns, department discovery, deals, best sellers, new arrivals, recommendations, trust sections, and newsletter
- Flexible product catalog with categories, subcategories, brands, sorting, price filters, ratings, and availability
- Search that matches product names, categories, brands, and related product terms
- Product detail pages with gallery, price, discounts, stock, delivery, return information, seller details, specifications, reviews, frequently bought together, and similar products
- Wishlist, cart, coupon simulation, checkout, payment selection, order confirmation, and order tracking
- Customer account, sign-up, login, orders, returns, refunds, reviews, and support routes

## Seller Dashboard

- Seller registration and verification status
- Seller profile and trust information
- Product creation and image URL workflow
- Inventory and order management
- Shipment status updates
- Revenue, payouts, reviews, coupons, and analytics views

## Admin Dashboard

- Sales, orders, users, sellers, approvals, products, and categories
- Payment, refund, return, coupon, and marketplace management
- Analytics, inventory alerts, fraud-monitoring concepts, and role-based access concepts

## Product Image Workflow

Product images are stored as files or hosted assets and referenced by URL in product data.

```text
Upload image -> process/crop image -> store image -> save URL -> render in storefront
```

Important locations:

- `public/product-photos` - uploaded source product sheets
- `public/product-photos/processed` - processed product images
- `public/marketplace-assets` - banners, campaign images, and marketplace visuals
- `lib/generated-products.json` - generated catalog data
- `lib/new-upload-products.json` - products created from newer uploads

Recommended production image format:

- Main product image: 1000 x 1000 WebP
- Thumbnail: 300 x 300 WebP
- Clean white or soft-gray background
- One clearly visible product per image

## Marketplace Categories

Electronics, Fashion, Beauty, Home and Living, Furniture, Kitchen, Grocery, Books, Sports, Toys, Baby and Kids, Automotive, Office Supplies, Pet Supplies, and Women's Fashion.

## Technology

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React icons
- Recharts

Production architecture targets:

- NestJS or Spring Boot APIs
- PostgreSQL
- Redis
- AWS S3 or Cloudinary
- JWT, refresh tokens, OAuth, and role-based access
- Stripe and Razorpay test integrations
- Docker, GitHub Actions, AWS, and Nginx

## Important Routes

| Route | Purpose |
| --- | --- |
| `/` | Marketplace homepage |
| `/products` | Product catalog and search results |
| `/products/[slug]` | Product detail page |
| `/wishlist` | Saved products |
| `/cart` | Shopping cart |
| `/checkout` | Secure checkout flow |
| `/orders` | Customer orders |
| `/login` | Role-aware login |
| `/sign-up` | Customer account creation |
| `/seller` | Seller dashboard |
| `/admin` | Admin dashboard |

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Production build:

```bash
npm run build
npm run start
```

## Portfolio Screenshots

### Product Detail

![Nexmart product detail](<public/Screenshot 2026-06-07 152635.png>)

### Product Specifications and Seller Trust

![Nexmart product specifications](<public/Screenshot 2026-06-07 152645.png>)

### Ratings and Reviews

![Nexmart reviews](<public/Screenshot 2026-06-07 152654.png>)

### Shopping Cart

![Nexmart shopping cart](<public/Screenshot 2026-06-07 152715.png>)

### Secure Checkout

![Nexmart checkout](<public/Screenshot 2026-06-07 152733.png>)

### Wishlist

![Nexmart wishlist](<public/Screenshot 2026-06-07 152810.png>)

### Login

![Nexmart login](<public/Screenshot 2026-06-07 152824.png>)

## Resume Description

**Nexmart - Premium Multi-Vendor E-commerce Platform**

Developed a full-stack-ready English-only multi-vendor e-commerce platform inspired by Japanese high-quality digital commerce design. Built customer shopping, seller and admin dashboards, product management, cart, checkout, order tracking, payment simulation, inventory, coupons, reviews, returns, analytics, AI recommendation placeholders, and role-aware authentication using Next.js, TypeScript, PostgreSQL-ready data modeling, Redis-ready caching concepts, Docker-ready architecture, and AWS or Cloudinary image storage workflows.

## Production Notes

This repository is a portfolio and demonstration project. Before production deployment, connect the UI to authenticated APIs, a persistent PostgreSQL database, secure object storage, verified payment webhooks, transactional email, monitoring, and automated tests.
