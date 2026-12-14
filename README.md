# Sanchay Finserv website

Portfolio website for Rahul Jadhav and Sanchay Finserv.

**Stack:** Next.js 14 (App Router), TypeScript, React 18, Tailwind CSS 3, framer-motion, EmailJS, lucide-react. Fonts (Bricolage Grotesque and Newsreader) load through `next/font`, so nothing extra to install.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev                  # http://localhost:3000
```

Production build: `npm run build && npm start`. Type check: `npm run typecheck`.

## 1. Set up the contact form (EmailJS)

1. Sign in at https://www.emailjs.com and add an **Email Service** (Gmail, Outlook, or your own SMTP). Copy its **Service ID**.
2. Create an **Email Template**. Use these variables in the template body:

   | Variable | Meaning |
   | --- | --- |
   | `{{from_name}}` | Visitor's name |
   | `{{from_email}}` | Visitor's email address |
   | `{{subject}}` | Subject line |
   | `{{message}}` | Message text |

   Set **To Email** to the inbox that should receive enquiries. Set **Reply-To** to `{{from_email}}` so you can answer straight from your inbox. Copy the **Template ID**.
3. In **Account → General**, copy your **Public Key**.
4. Put all three in `.env.local`:

   ```
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=...
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=...
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=...
   NEXT_PUBLIC_CONTACT_EMAIL=you@yourdomain.com
   ```

   Restart `npm run dev` after changing env values. On Vercel or Netlify, add the same variables in the project settings.

In the EmailJS dashboard, restrict the allowed domains to your live site so nobody else can use your public key. The form also has a hidden honeypot field that catches basic bots.

## 2. Add Rahul's photo

Copy a portrait (about 800 x 1000, portrait orientation) into `public/`, for example `public/rahul.jpg`, then open `lib/siteData.ts` and set:

```ts
photo: "/rahul.jpg",
```

Until then the hero shows an "RJ" monogram.

## 3. Edit content

All text lives in `lib/siteData.ts` (ventures, advisory areas, approach steps, phone and email). Section markup is in `components/`. Tailwind is configured in `tailwind.config.ts` and `postcss.config.mjs`. Use Tailwind utility classes in the components; shared resets, brand tokens and a few decorative effects remain in `app/globals.css`. Brand colors are defined in the Tailwind theme and as CSS variables:

| Variable | Value | Use |
| --- | --- | --- |
| `--navy` | `#0B2545` | Primary, dark sections, text |
| `--gold` | `#E8A317` | Accent, buttons |
| `--gold-deep` | `#9A5B00` | Accent text on light backgrounds (passes contrast) |

## Logos

`public/sanchay-finserv-logo.svg` is for light backgrounds and `public/sanchay-finserv-logo-light.svg` for dark ones. The tab icon is `app/icon.svg`.

