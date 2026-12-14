import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Ventures from "@/components/Ventures";
import Advisory from "@/components/Advisory";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a className="fixed left-4 -top-20 z-[100] rounded-[10px] bg-gold px-[18px] py-3 font-display font-semibold text-navy transition-[top] duration-200 focus:top-4 skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Ventures />
        <Advisory />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

