"use client";

import ScrollProgress from "@/components/ScrollProgress";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import VenturesSection from "@/components/VenturesSection";
import AdvisorySection from "@/components/AdvisorySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <Header />
      <Hero />
      <AboutSection />
      <VenturesSection />
      <AdvisorySection />
      <ContactSection />
      <Footer />
    </main>
  );
}
