# ProfitPilot - Profit Margin & Pricing Strategy Calculator (Business Edition)

ProfitPilot is a comprehensive, production-ready financial toolkit for resellers, freelancers, and small businesses. It provides high-performance calculation tools for margins, platform fees, and business health.

## 🚀 Business Features

- **⚡ Instant Calculations**: Real-time feedback with zero layout shifts and debounced inputs.
- **📈 Monetization Ready**: 
  - Responsive **Google AdSense** placeholders with reserved space.
  - Strategic **Affiliate Link** placements for Amazon, eBay, and ShipStation.
  - Floating **Tip Jar** (Buy Me a Coffee) for community support.
- **📧 Lead Generation**: 
  - Newsletter signup form in the footer.
  - Gated **Pro PDF Reports** (Email capture required before download).
- **📱 PWA & Offline Support**: Installable on mobile/desktop with service worker caching via `vite-plugin-pwa`.
- **🔍 SEO & Socials**: Dynamic meta tags per page via `react-helmet-async`, Open Graph support, and `robots.txt`.
- **🛡️ Legal & Privacy**: 
  - Built-in **Cookie Consent** banner.
  - LocalStorage-based data persistence per tab.
  - Privacy-friendly analytics tracking for user behavior.

## 🛠️ Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool & PWA plugin
- **Tailwind CSS 4.0** - Utility-first styling with modern neutrals and blue accents
- **Recharts** - Data visualization for break-even and profit projection
- **@react-pdf/renderer** - Dynamic, professional PDF generation
- **React Helmet Async** - SEO and head tag management
- **React Icons (Fi)** - Clean, consistent iconography

## ⚙️ Setup & Deployment

### 1. Installation
Because this project uses React 19, use the `--legacy-peer-deps` flag to handle dependency conflicts with older libraries:

```bash
npm install --legacy-peer-deps
```

### 2. Configuration
Create a `.env` file from the example:
```bash
cp .env.example .env
```
Key variables to update:
- `VITE_ADSENSE_CLIENT`: Your Google AdSense publisher ID.
- `VITE_ANALYTICS_ID`: GA4 or Plausible tracking ID.
- `VITE_PAYPAL_DONATION_URL`: Your PayPal.me or BuyMeACoffee link.
- `VITE_AFFILIATE_AMAZON`: Your Amazon affiliate tag link.

### 3. Development
```bash
npm run dev
```

### 4. Production Build
```bash
npm run build
```

### 5. Deployment (Vercel)
The project includes a `vercel.json` for optimized routing, security headers (CSP, Frame Options), and clean URLs. Simply push to GitHub and import into Vercel.

## 📊 Maintenance & Updates

### Updating Platform Fees
Platform fee logic is centralized in `src/data/platformFees.js`. Update the `feeFunction` and `formula` strings here whenever platforms like eBay or Amazon change their rates.

### Analytics Tracking
Custom events are tracked via `src/utils/analytics.js`. You can swap the mock implementation for a real GA4 or Plausible snippet by following the comments in that file.

## 📄 License
MIT License. Built for the entrepreneur and reseller community.

---
**Disclaimer:** This tool provides estimates for informational purposes only. Always verify fees with official platform documentation. Not financial or legal advice.
