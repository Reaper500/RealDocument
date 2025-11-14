# Setup Guide

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Production Deployment

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Start production server:**
   ```bash
   npm start
   ```

## Configuration

### Webhook URLs (Production)

Before deploying, update the webhook URLs in:

- `/app/api/log/route.ts` - Form submission logging
- `/app/api/track/route.ts` - Tracking pixel logging

Replace the console.log statements with actual webhook calls:

```typescript
await fetch('YOUR_WEBHOOK_URL', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(logData)
});
```

### Favicon

Place your `favicon.ico` file (EU flag + golden shield design) in the `/public` directory.

### Environment Variables

Create `.env.local` for production:

```env
WEBHOOK_URL=your_secure_webhook_endpoint
NEXT_PUBLIC_SITE_URL=https://eurofastlicense.eu
```

## Features

✅ 5 Complete Pages (Home, Services, How It Works, Privacy, Contact)
✅ Responsive Design (Mobile-first)
✅ SEO Optimized (Meta tags, Open Graph, Twitter Cards)
✅ Tracking System (Form logging + tracking pixel)
✅ GDPR Compliant UI/UX
✅ Modern Animations (Fade-in, hover effects, EU flag wave)
✅ TypeScript + Tailwind CSS
✅ No External UI Dependencies

## Important Notes

- **Ethical Use Only**: This is for security research purposes
- **Data Handling**: Configure webhooks to forward data securely
- **No Long-term Storage**: Do not store PII locally
- **GDPR Compliance**: Ensure all data handling complies with regulations

