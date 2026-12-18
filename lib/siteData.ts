export const site = {
  name: "Sanchay Finserv",
  person: "Rahul Jadhav",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  phone: "+91 77100 30892",
  phoneHref: "tel:+917710030892",
  /** Put a portrait in /public (for example "/rahul.jpg") and set the path here. */
  photo: "/logo.jpeg" as string | null,
};

export const navItems: ReadonlyArray<{ label: string; href: string }> = [
  { label: "About", href: "#about" },
  { label: "Ventures", href: "#ventures" },
  { label: "Advisory", href: "#advisory" },
  { label: "Contact", href: "#contact" },
];


export const approach = [
  {
    title: "Start with your goals",
    text: "Begin with what matters to you and the future you want to plan for.",
  },
  {
    title: "Understand your options",
    text: "Review relevant protection and long-term savings options clearly.",
  },
  {
    title: "Think long term",
    text: "Make considered choices with your changing needs in mind.",
  },
];

export const ventures = [
  {
    sector: "Manufacturing",
    name: "Erfolg Ganar Pvt. Ltd.",
    text: "Laboratory equipment manufacturer with an international footprint, exporting to more than five countries.",
  },
  {
    sector: "Architectural Design & Consultancy",
    name: "Sushrud Design",
    text: "A design-led venture focused on thoughtful solutions and bringing ideas into the world.",
  },
  {
    sector: "Sales & distribution",
    name: "Erfolg Ganar Sales LLP",
    text: "A sales and distribution business built around relationships, execution and long-term value.",
  },
  {
    sector: "Pharmaceuticals",
    name: "Sushrud Pharmaceutical LLP",
    text: "A pharmaceutical advisory business focused on regulatory compliance, quality assurance, and market access.",
  },
  {
    sector: "Luxury e-commerce",
    name: "De-Rexito",
    text: "A luxury clothing and lifestyle e-commerce brand focused on premium design, product quality, and an elevated customer experience.",
  },
];

export const advisory = [
  {
    title: "Wealth management",
    text: "Bring savings, investments and life goals into one considered plan, reviewed as life evolves.",
    tag: "Build with intention",
  },
  {
    title: "Equity management",
    text: "Create an investment approach aligned with your time horizon, objectives and capacity for risk.",
    tag: "Clarity over noise",
  },
  {
    title: "Retirement planning",
    text: "Translate the future you want into a practical target, timeline and disciplined funding plan.",
    tag: "Think beyond today",
  },
  {
    title:"Insurance advisory",
    text: "Evaluate protection needs and options with clarity, context and a long-term view.",
    tag: "Protect what matters",
  },
  {
    title: "Stock market advisory",
    text: "Make sense of market opportunities with a clear thesis, context and transparent reasoning.",
    tag: "Research-led perspective",
  },
  {
    title: "Redevelopment & PMC advisory",
    text: "Support societies and property owners through redevelopment feasibility, evaluation and developer selection.",
    tag: "Navigate complexity",
  },
];

export const missionParagraphs = [
  "Sanchay Finserv is driven by a purpose beyond business—to contribute towards building a financially aware, empowered and self-reliant society.",
  "Our vision is to simplify financial knowledge, promote financial literacy and encourage individuals and families to make informed financial decisions. We believe that disciplined savings, responsible investments and thoughtful financial planning can transform lives and create opportunities for future generations.",
  "Through Sanchay Finserv, we aspire to bridge the gap between financial knowledge and accessibility, helping people from diverse backgrounds achieve financial independence, security and sustainable prosperity.",
  "For us, success is not merely measured by business growth, but by the positive impact we create in society, the trust we earn and the lives we help improve.",
];

export const leadershipParagraphs = [
  "I believe that true entrepreneurship goes beyond building businesses—it is about identifying meaningful opportunities, solving real challenges and creating sustainable impact. While industries, markets and business models may differ, the fundamentals of success remain constant: strategic clarity, disciplined execution, adaptability and a commitment to excellence.",
  "My approach is rooted in understanding before acting, making decisions with conviction and balancing ambition with responsibility. I value meaningful relationships, strong teams, continuous innovation and sustainable growth over short-term gains.",
  "For me, leadership is about creating direction, empowering people and transforming vision into measurable outcomes. It is not simply about achieving success today, but building businesses, partnerships and institutions that remain relevant and resilient tomorrow.",
];

