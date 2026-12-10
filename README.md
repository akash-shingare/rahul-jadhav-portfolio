# Rahul Jadhav Portfolio — component structure

This refactor assumes your existing Next.js App Router project and its original global stylesheet.

## Included files

- `app/page.tsx` — page composition
- `components/` — Header, Hero, About, Ventures, Advisory, Contact, ContactForm, Footer, Reveal and ScrollProgress
- `lib/siteData.ts` — profile, navigation, ventures, advisory and principles data
- `app/contact-form.css` — styles for the added contact form
- `.env.local.example` — EmailJS environment variable template

## 1. Install dependencies

```bash
npm install framer-motion lucide-react @emailjs/browser
```

Your project should already have `next`, `react` and `react-dom`.

## 2. Copy files into your project

Copy the included `app`, `components` and `lib` folders into the root of your Next.js project. Merge rather than overwrite your existing `app` folder.

Keep your original `app/globals.css` (the original portfolio styles are not included in the supplied pasted TSX file). Keep the image at `public/rahul-office.webp`.

Add this import to your existing `app/globals.css`:

```css
@import "./contact-form.css";
```

Alternatively, import `./contact-form.css` from `app/layout.tsx` alongside `globals.css`.

If your project does not use the `@/` alias, replace imports such as `@/components/Header` with relative imports, or configure the standard Next.js `@/*` path alias in `tsconfig.json`.

## 3. Configure EmailJS

1. Create an account at https://www.emailjs.com/.
2. Add and connect an email service.
3. Create an email template.
4. Add these template variables to the template:

```text
{{from_name}}
{{from_email}}
{{phone}}
{{subject}}
{{message}}
{{reply_to}}
```

Suggested template:
- To: your receiving email address
- From name: `{{from_name}}`
- Reply-to: `{{reply_to}}`
- Subject: `Portfolio enquiry: {{subject}}`
- Body: include sender name, email, phone and message.

5. Copy `.env.local.example` to `.env.local` and replace the placeholder values:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxxx
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxxx
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxx
```

EmailJS's browser public key is intended for client-side use. Do not put a private key or account secret in a `NEXT_PUBLIC_` variable. Configure EmailJS domain restrictions and abuse protection in your EmailJS account.

6. Restart the development server after changing environment variables:

```bash
npm run dev
```

## Notes

- The form sends directly from the browser using EmailJS; no Next.js API route is needed.
- The submitted field names must match the EmailJS template variables above.
- The original CSS for the rest of the portfolio was not included in the supplied text file, so retain your existing stylesheet to preserve the original visual design.
- Update the profile details and portfolio content in `lib/siteData.ts`.
