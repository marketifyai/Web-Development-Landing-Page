# Marketify AI — Website Development Landing Page

Dedicated Google Ads landing page for Marketify AI Website Development Services (`/website-development-company-in-delhi/`), built for zero-friction GitHub → Vercel deployment with secure server-side email lead delivery.

## Project Structure

- `public/index.html` — Single SEO & conversion-focused landing page (opens directly in any browser and serves at `/` and `/website-development-company-in-delhi/` on Vercel)
- `public/assets/css/styles.css` — Marketify AI dark theme (`#121212` base, `#11E44F` accent, `Red Hat Text` typography)
- `public/assets/js/tracking-config.js` — Configurable Google Tag Manager / Google Ads / GA4 IDs
- `public/assets/js/main.js` — Validation, spam/duplicate guards, FAQ/tabs UI, and verified conversion tracking
- `api/enquiry.js` — Vercel Node.js serverless function (`POST /api/enquiry`) sending email leads via Gmail/Custom SMTP (`nodemailer`) or Resend API
- `api/health.js` — Safe environment check endpoint (`GET /api/health`)
- `vercel.json` — Vercel output directory (`public`), URL rewrites for `/website-development-company-in-delhi/`, and security headers
- `package.json` — `nodemailer` dependency for SMTP delivery

## 1. Deploy via GitHub + Vercel

1. Push this repository to GitHub.
2. In Vercel, click **Add New Project** and import your GitHub repository.
3. Leave Build Command / Output Directory at defaults (handled automatically by `vercel.json` and `package.json`).
4. Add Environment Variables in **Vercel Dashboard → Project → Settings → Environment Variables** (see Section 2).
5. Deploy and test `/website-development-company-in-delhi/` and `/api/health`.

## 2. Configure Email Delivery to `marketifyai@gmail.com`

Choose **Option A (Gmail App Password SMTP)** or **Option B (Resend HTTP API)**. Never place credentials in frontend code.

### Option A: Gmail SMTP (Recommended if sending directly from `marketifyai@gmail.com`)

1. Enable **2-Step Verification** on the `marketifyai@gmail.com` Google account.
2. Create a 16-character **App Password** at `https://myaccount.google.com/apppasswords`.
3. Add these Environment Variables in Vercel:
   - `LEAD_TO_EMAIL` = `marketifyai@gmail.com`
   - `SMTP_HOST` = `smtp.gmail.com`
   - `SMTP_PORT` = `465`
   - `SMTP_SECURE` = `true`
   - `SMTP_USER` = `marketifyai@gmail.com`
   - `SMTP_PASS` = `<your-16-char-app-password>`
   - `SMTP_FROM_NAME` = `Marketify AI Website Leads`
   - `SMTP_FROM_EMAIL` = `marketifyai@gmail.com`

*(You can also use Hostinger SMTP for `info@marketifyai.in` by changing `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM_EMAIL`.)*

### Option B: Resend HTTP API

1. Create a free API key at `https://resend.com`.
2. Add Environment Variables in Vercel:
   - `LEAD_TO_EMAIL` = `marketifyai@gmail.com`
   - `RESEND_API_KEY` = `re_...`
   - `RESEND_FROM_EMAIL` = `Marketify AI <onboarding@resend.dev>` (or your verified `marketifyai.in` domain address)

### Verify Email Setup After Deploy

1. Open `https://<your-vercel-domain>/api/health` — confirm `"emailConfigured": true`.
2. Submit a test enquiry on the landing page and verify the email arrives in `marketifyai@gmail.com`.

## 3. Configure Google Tag Manager / Google Ads Conversion Tracking

Open `public/assets/js/tracking-config.js` and fill in your real IDs:

- `gtmId`: Paste your Google Tag Manager container ID (note: `GTM-NSXDBCN6` was observed on `https://marketifyai.in/`).
- Or, if not firing Google Ads via GTM, set `googleAdsConversionId` (`AW-...`) and `googleAdsConversionLabel`.

**Important:** Primary lead conversions (`generate_lead`) only fire inside `main.js` **after** `/api/enquiry` returns HTTP `200 OK` with `{ ok: true }`, and are deduplicated per `submissionId`.
