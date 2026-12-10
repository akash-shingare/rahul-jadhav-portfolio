
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rahul Jadhav | Founder & Strategic Advisor",
  description:
    "The work, ventures and advisory philosophy of Rahul Jadhav. Building businesses with clarity, discipline and a long-term perspective.",
  openGraph: {
    title: "Rahul Jadhav | Founder & Strategic Advisor",
    description:
      "A long-term perspective on business, wealth and growth.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
