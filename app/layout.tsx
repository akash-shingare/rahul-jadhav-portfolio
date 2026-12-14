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

export const metadata: Metadata = {
  title: "Sanchay Finserv | Rahul Jadhav, entrepreneur and financial adviser",
  description:
    "Rahul Jadhav is an entrepreneur, business leader and Financial & Wealth Adviser with HDFC Life. Explore his ventures and advisory work.",
  openGraph: {
    title: "Sanchay Finserv | Rahul Jadhav",
    description:
      "Entrepreneur, business leader and financial adviser. Building businesses, thinking long term.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B2545",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
