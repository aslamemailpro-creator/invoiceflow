# InvoiceFlow - Setup Guide

## Quick Start (5 minutes)

### 1. Create a Supabase Project (Free)
1. Go to https://supabase.com and create an account
2. Click "New Project" and give it a name
3. Copy your **Project URL** and **anon/public key** from Settings > API
4. Go to **SQL Editor** and paste the contents of `supabase-schema.sql`, then click "Run"

### 2. Create a Stripe Account (Free)
1. Go to https://stripe.com and create an account
2. In the Dashboard, go to **Developers > API Keys**
3. Copy your **Publishable key** and **Secret key** (use test keys first)
4. Create a product:
   - Go to **Products > Add Product**
   - Name: "InvoiceFlow Pro"
   - Price: $9/month (recurring)
   - Copy the **Price ID** (starts with `price_`)

### 3. Configure Environment Variables
1. Copy `.env.local.example` to `.env.local`
2. Fill in all the values:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbG...
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_PRICE_ID=price_...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Run Locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

### 5. Deploy to Vercel (Free)
1. Push your code to GitHub
2. Go to https://vercel.com and import the repository
3. Add all environment variables from `.env.local` in the Vercel dashboard
4. Update `NEXT_PUBLIC_APP_URL` to your Vercel URL
5. Deploy!

### 6. Set Up Stripe Webhooks (for Pro subscriptions)
1. In Stripe Dashboard > Developers > Webhooks
2. Add endpoint: `https://your-domain.vercel.app/api/webhook`
3. Listen for events: `checkout.session.completed`, `customer.subscription.deleted`
4. Copy the webhook signing secret to `STRIPE_WEBHOOK_SECRET`

## How It Makes Money

- **Free tier**: 3 invoices/month (attracts users)
- **Pro tier**: $9/month for unlimited invoices
- **Unit economics**: At just 100 paying users = $900/month passive income
- **Growth**: SEO ("free invoice generator"), Product Hunt launch, social media

## Marketing Ideas
- Submit to Product Hunt, Hacker News, IndieHackers
- Write blog posts about invoicing tips (SEO)
- Share on Twitter/X, Reddit (r/freelance, r/smallbusiness)
- Create a YouTube tutorial "How to invoice clients as a freelancer"
