import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Newsreader } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const text = Newsreader({
  subsets: ["latin"],
  variable: "--font-text",
  style: ["normal", "italic"],
  display: "swap",
});

// Set NEXT_PUBLIC_SITE_URL in .env.local and in Vercel, e.g. https://www.yourdomain.in
const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com"
).replace(/\/$/, "");

const SITE_NAME = "Sanchay Finserv";
const DESCRIPTION =
  "Sanchay Finserv is the advisory practice of Rahul Jadhav, entrepreneur, business leader and Financial & Wealth Adviser with HDFC Life. Explore his ventures and financial planning work.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sanchay Finserv | Rahul Jadhav, entrepreneur and financial adviser",
    template: "%s | Sanchay Finserv",
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "Sanchay Finserv",
    "Rahul Jadhav",
    "financial adviser",
    "wealth adviser",
    "HDFC Life adviser",
    "financial planning India",
    "life insurance planning",
    "Erfolg Ganar",
    "Sushrud Design",
    "De-Rexito",
  ],
  authors: [{ name: "Rahul Jadhav", url: SITE_URL }],
  creator: "Rahul Jadhav",
  publisher: SITE_NAME,
  category: "finance",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Sanchay Finserv | Rahul Jadhav",
    description:
      "Entrepreneur, business leader and financial adviser. Building businesses, thinking long term.",
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_IN",
    // Place a 1200x630 image at app/opengraph-image.png and Next.js wires it up
    // automatically. Otherwise, uncomment and point to your own file:
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Sanchay Finserv" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanchay Finserv | Rahul Jadhav",
    description:
      "Entrepreneur, business leader and financial adviser. Building businesses, thinking long term.",
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: false,
  },
  // Paste the token from Google Search Console / Bing Webmaster when you have it
  // verification: { google: "YOUR_GOOGLE_TOKEN", other: { "msvalidate.01": "YOUR_BING_TOKEN" } },
};

export const viewport: Viewport = {
  themeColor: "#0B2545",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: DESCRIPTION,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "FinancialService",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      image: `${SITE_URL}/logo.png`,
      description: DESCRIPTION,
      telephone: "+917710030892",
      areaServed: { "@type": "Country", name: "India" },
      founder: { "@id": `${SITE_URL}/#rahul-jadhav` },
      // Add once you have them:
      // address: { "@type": "PostalAddress", streetAddress: "...", addressLocality: "...", addressRegion: "...", postalCode: "...", addressCountry: "IN" },
      // sameAs: ["https://www.linkedin.com/in/...", "https://www.instagram.com/..."],
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#rahul-jadhav`,
      name: "Rahul Jadhav",
      url: SITE_URL,
      jobTitle: "Founder & CEO, Financial & Wealth Adviser",
      worksFor: { "@id": `${SITE_URL}/#organization` },
      affiliation: { "@type": "Organization", name: "HDFC Life" },
      knowsAbout: [
        "Financial planning",
        "Wealth advisory",
        "Entrepreneurship",
        "Business leadership",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={`${display.variable} ${text.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}