import Image from "next/image";
import { FiArrowRight, FiBarChart2, FiCompass, FiHeart, FiHome, FiPieChart, FiShield, FiSunset, FiTarget, FiTrendingUp } from "react-icons/fi";
import Header from "@/components/Header";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { advisory, approach, leadershipParagraphs, missionParagraphs, site, ventures } from "@/lib/siteData";

const stepIcons = [FiTarget, FiCompass, FiTrendingUp];
const serviceIcons = [FiPieChart, FiBarChart2, FiSunset, FiShield, FiTrendingUp, FiHome];
const Btn = ({ href, children, ghost }: { href: string; children: React.ReactNode; ghost?: boolean }) => (
  <a href={href} className={`pill ${ghost ? "pill-ghost" : ""}`}>{children} <FiArrowRight aria-hidden /></a>
);

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" className="mx-auto max-w-[1200px] space-y-14 px-4 pt-24 sm:px-8">
        <section id="top" className="rise grid items-center gap-8 py-4 lg:min-h-[78vh] lg:grid-cols-2">
          <div>
            <p className="chip">Building businesses. Thinking long term.</p>
            <h1 className="mt-3 text-[clamp(2.5rem,5.5vw,4.25rem)] font-extrabold leading-[1.05] tracking-tight">
              A clear vision. <span className="shine block">A lasting impact.</span>
            </h1>
            <p className="soft my-6 max-w-md">I&apos;m {site.person}, entrepreneur, business leader and strategic advisor. I build with conviction and believe the best decisions are made with clarity, discipline and a long-term view.</p>
            <div className="flex flex-wrap gap-3">
              <Btn href="#ventures">Explore my work</Btn>
              <Btn href="#contact" ghost>Start a conversation</Btn>
            </div>
          </div>
          <div className="dark-panel relative flex min-h-[460px] items-end overflow-hidden shadow-2xl">
            <div aria-hidden className="bars"><i /><i /><i /></div>
            <div className="relative z-10 w-1/2 self-center p-6">
              <p className="text-[#F2B93B]">Driven by purpose</p>
              <p className="my-3 text-2xl font-bold">{site.person}</p>
              <p className="text-sm opacity-80">Financial &amp; Wealth Advisor</p>
              <Image src="/hdfc-life-logo.jpg" alt="HDFC Life" width={120} height={40} className="mt-5 rounded-lg bg-white p-1" />
            </div>
            <div className="absolute bottom-0 right-0 h-[92%] w-[55%]">
              <Image src="/logo.jpeg" alt={site.person} fill priority sizes="(max-width:1024px) 55vw, 340px" className="rounded-tl-[80px] object-cover object-top" />
            </div>
          </div>
        </section>

        <section aria-label="How I approach the conversation" className="grid gap-4 md:grid-cols-3">
          {approach.map((s, i) => { const Icon = stepIcons[i]; return (
            <article key={s.title} className="card">
              <h3 className="flex items-center gap-3 font-bold"><span className="icon"><Icon /></span>{s.title}</h3>
              <p className="soft mt-4 text-sm">{s.text}</p>
            </article>); })}
        </section>

        <section id="about" className="tint grid items-center gap-6 lg:grid-cols-[220px_1fr_280px]">
          <div className="relative h-64 overflow-hidden rounded-2xl">
            <Image src="/rahul-office.png" alt={`${site.person} in his office`} fill sizes="(max-width:1024px) 100vw, 220px" className="object-cover" />
          </div>
          <div>
            <h2 className="h">A clearer path to your next chapter.</h2>
            <p className="soft my-4 text-sm">I&apos;m a Financial and Wealth Adviser with HDFC Life. I help individuals and families explore financial protection and long-term savings options in the context of their goals.</p>
            <Btn href="#contact">Start a conversation</Btn>
          </div>
          <blockquote className="card font-semibold">“Clear information. Thoughtful conversations. Decisions that are yours to make.”</blockquote>
        </section>

        <section id="advisory">
          <h2 className="h">Make decisions with perspective.</h2>
          <p className="soft mt-2 max-w-xl">A considered approach to wealth, markets and property, grounded in goals, context and clear thinking.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {advisory.map((a, i) => { const Icon = serviceIcons[i]; return (
              <article key={a.title} className="card flex flex-col items-start gap-3">
                <span className="icon"><Icon /></span>
                <h3 className="font-bold">{a.title}</h3>
                <p className="soft text-sm">{a.text}</p>
                <p className="accent text-sm">{a.tag}</p>
                <a href="#contact" className="mt-auto inline-flex items-center gap-2 text-sm font-bold">Discuss this with me <FiArrowRight aria-hidden /></a>
              </article>); })}
          </div>
          <p className="soft mt-4 text-xs">Advisory services are subject to applicable registrations, regulations and suitability requirements. Investment in securities markets is subject to market risks. Please read all related documents carefully.</p>
        </section>

        <section className="dark-panel grid gap-8 p-8 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <FiHeart className="text-3xl text-[#F2B93B]" />
            <h2 className="h mt-4">Sanchay Finserv</h2>
            <p className="text-[#F2B93B]">Empowering society through financial awareness</p>
            <p className="mt-4 flex items-center gap-2 text-sm"><FiShield />Building trust through informed decisions</p>
          </div>
          <div className="space-y-3 text-base leading-7 opacity-90">
            {missionParagraphs.map((p) => <p key={p}>{p}</p>)}
            <p className="font-bold">Empowering individuals. Strengthening families. Building a financially resilient society.</p>
          </div>
        </section>

        <section id="ventures" className="tint">
          <h2 className="h">Built across different worlds.</h2>
          <p className="soft mt-2">Different industries. One consistent belief: build thoughtfully, execute with intent and create value that lasts.</p>
          <ul className="mt-6 flex flex-wrap gap-4">
            {ventures.map((v) => (
              <li key={v.name} className="card min-w-[240px] flex-1">
                <p className="accent text-sm">{v.sector}</p>
                <h3 className="my-2 font-bold">{v.name}</h3>
                <p className="soft text-sm">{v.text}</p>
              </li>))}
          </ul>
        </section>

        <section className="tint grid gap-6 lg:grid-cols-[1fr_1.5fr]">
          <h2 className="h">Build with purpose. <span className="accent block">Lead with conviction.</span></h2>
          <div className="space-y-3 text-base leading-7">
            {leadershipParagraphs.map((p) => <p key={p}>{p}</p>)}
            <p className="font-bold">Build with purpose. Lead with conviction. Execute with discipline. Create lasting value.</p>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
