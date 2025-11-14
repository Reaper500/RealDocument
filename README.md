# EuroFastLicense

A professional, modern, EU-focused honeypot website built with Next.js 14+ (App Router) and Tailwind CSS.

## 🚀 Tech Stack

- **Next.js 14+** (App Router)
- **TypeScript**
- **Tailwind CSS v3.4+**
- **Lucide React** (Icons)
- **No external UI libraries** (pure Tailwind)

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Build

```bash
npm run build
npm start
```

## 📁 Project Structure

```
app/
├── layout.tsx          # Root layout with metadata
├── page.tsx            # Homepage
├── services/page.tsx    # Services page
├── how-it-works/page.tsx # How it works page
├── privacy/page.tsx    # Privacy policy
├── contact/page.tsx    # Contact form
├── api/
│   ├── log/route.ts    # Form submission logging
│   └── track/route.ts  # Tracking pixel
components/
├── Header.tsx          # Navigation header
├── Footer.tsx          # Footer
├── TrustBar.tsx        # Trust indicators
├── StepCard.tsx        # Process step card
└── CountryCard.tsx     # Country service card
lib/
└── utils.ts            # Utility functions
```

## 🎨 Design

- **Primary Color**: #0044CC (EU Blue)
- **Accent Color**: #FFD700 (Gold)
- **Background**: #F8F9FA (Light Gray)
- **Font**: Inter (Google Fonts)

## ⚠️ Important Notes

- This is for **ethical security research only**
- API routes log data to console by default
- In production, configure webhook URLs in `/app/api/log/route.ts` and `/app/api/track/route.ts`
- **DO NOT** store PII long-term - forward to secure endpoints immediately
- All data handling must comply with GDPR regulations

## 📝 Environment Variables

Create a `.env.local` file for production:

```env
WEBHOOK_URL=your_secure_webhook_url
```

## 🔒 Security

- AES-256 encryption mentioned in UI
- TLS 1.3 for data in transit
- GDPR compliant data handling
- No long-term PII storage

## 📄 License

For ethical security research purposes only.

