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
