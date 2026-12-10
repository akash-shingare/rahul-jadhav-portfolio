# Rahul Jadhav — Portfolio

A personal portfolio website for **Rahul Jadhav**, presenting his work as a founder, CEO, and strategic advisor. The site brings together his professional introduction, business ventures, advisory areas, and a contact form.

The project is built with **Next.js 15**, **React 19**, and **TypeScript**. It uses Framer Motion for animation and EmailJS for contact-form submissions.

## Website Sections

The homepage is composed of the following sections:

- **Hero** — introduces Rahul and his long-term, business-focused approach, with a profile image and links to the rest of the site.
- **About** — presents his perspective on entrepreneurship, business building, and long-term decision-making.
- **Ventures** — displays the ventures and businesses listed in the site's data.
- **Advisory** — presents five advisory areas: wealth management, equity management, retirement planning, stock market advisory, and redevelopment/PMC advisory.
- **Contact** — provides email and phone links, along with a form that sends enquiries through EmailJS.
- **Footer** — includes the copyright notice and a general-information disclaimer.

The interface also includes responsive navigation, animated content reveals, a scroll-progress indicator, and motion-reduction support.

## Tech Stack

| Technology | Use |
| --- | --- |
| [Next.js 15](https://nextjs.org/) | React framework and application structure |
| [React 19](https://react.dev/) | UI components |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe application code |
| [Framer Motion](https://www.framer.com/motion/) | Animations and scroll interactions |
| [Lucide React](https://lucide.dev/) | Interface icons |
| [EmailJS Browser SDK](https://www.emailjs.com/docs/sdk/installation/) | Contact-form email delivery |
| CSS | Layout, responsive styling, and visual design |

## Project Structure

```text
rahul-jadhav-portfolio/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AboutSection.tsx
│   ├── AdvisorySection.tsx
│   ├── ContactForm.tsx
│   ├── ContactSection.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Reveal.tsx
│   ├── ScrollProgress.tsx
│   └── VenturesSection.tsx
├── lib/
│   └── siteData.ts
├── public/
│   ├── rahul-office.png
│   └── rahul-office.webp
├── .gitignore
├── next.config.ts
├── package-lock.json
├── package.json
└── tsconfig.json
```

### Where to make changes

- `app/page.tsx` — controls the order of the homepage sections.
- `app/layout.tsx` — defines the root layout and page metadata.
- `app/globals.css` — contains the global styles, section styles, contact-form styles, and responsive rules.
- `components/` — contains the individual page sections and reusable interface components.
- `lib/siteData.ts` — contains the profile details, navigation items, venture information, advisory areas, and principles.
- `public/` — contains the profile images used by the website.

The hero component currently references `/rahul-office.png`.

## Getting Started

### Requirements

- Node.js (an active LTS version is recommended)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/akash-shingare/rahul-jadhav-portfolio.git
cd rahul-jadhav-portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure EmailJS

The contact form uses the EmailJS Browser SDK. Create an EmailJS account, configure an email service and template, and obtain your service ID, template ID, and public key.

Create a file named `.env.local` in the project root:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

Replace the example values with the values from your EmailJS account.

The contact form reads these three variables in `components/ContactForm.tsx` and calls `emailjs.sendForm()` when a visitor submits the form. If any variable is missing, the form displays its error state.

#### EmailJS template variables

The form fields use these exact HTML field names:

| Field name | Description |
| --- | --- |
| `from_name` | Visitor's name |
| `from_email` | Visitor's email address |
| `subject` | Enquiry subject |
| `message` | Visitor's message |

Make sure the EmailJS template uses the corresponding variables:

```text
{{from_name}}
{{from_email}}
{{subject}}
{{message}}
```

The form includes required-field validation and length limits in the browser. Configure appropriate abuse protection and allowed-domain settings in your EmailJS account before publishing the site.

> **Environment-variable security:** The `NEXT_PUBLIC_` prefix makes these values available to browser-side code. Use only the EmailJS public key here. Do not put a private key, account secret, or other server-side credential in a `NEXT_PUBLIC_` variable.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

The scripts below are defined in the repository's `package.json`.

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Builds the application for production |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs the configured `next lint` command |

There is no test script defined in the current `package.json`.

## Updating Portfolio Content

Most of the portfolio's editable text and structured content is in `lib/siteData.ts`.

You can update:

- Profile name, role, email address, and phone number in `profile`.
- Navigation labels and section links in `navItems`.
- Business names, categories, and descriptions in `ventures`.
- Advisory titles, descriptions, and tags in `advisory`.
- The principles displayed in the About section in `principles`.

The layout and section components are in the `components/` directory. Global and section-specific styling, including the contact form, is in `app/globals.css`.

## Deployment

This is a Next.js application and can be deployed on a platform that supports Next.js, such as [Vercel](https://vercel.com/).

### Deploying to Vercel

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Add the three EmailJS environment variables in the Vercel project settings:
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
4. Deploy the project.
5. If using a custom domain, add it in Vercel and follow the DNS instructions shown there.
6. If EmailJS domain restrictions are enabled, allow the deployed website's domain in your EmailJS settings.

When environment variables are added or changed in Vercel, redeploy the application for the changes to take effect.

## Contact Form Troubleshooting

If the contact form cannot send a message:

1. Confirm that all three EmailJS environment variables are present and correct.
2. Confirm that the EmailJS service and template are active.
3. Check that the template uses `from_name`, `from_email`, `subject`, and `message`.
4. Restart the local development server after editing `.env.local`.
5. If deployed, confirm the variables are configured in the hosting provider and redeploy.
6. Check the browser developer console and EmailJS dashboard for errors.

## Important Information

The website includes a general-information disclaimer. Its advisory section also states that services are subject to applicable registrations, regulations, and suitability requirements, and that securities-market investments are subject to market risks.

Make sure all profile details, business descriptions, service claims, registrations, and legal disclosures are reviewed and accurate before the website is made public.

## License

No license file or license declaration is included in the repository. Unless the repository owner adds a license, reuse and redistribution permissions are not granted by this README.
