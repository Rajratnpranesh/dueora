export const site = {
  name: "Dueora",
  tagline: "Good for business. Better for people.",
  positioning: "AI-powered collections and payments, designed around the people behind every balance.",
  description:
    "Dueora is building an AI-native financial recovery platform that helps lenders, collection agencies and businesses coordinate customer engagement, simplify repayments and improve financial outcomes — without replacing their existing systems.",
  // Explicit setting first, then the production domain Vercel provides at build time.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  stage:
    "Dueora is an early-stage company preparing for design partnerships and pilot deployments. Product previews on this site are illustrative and use synthetic data.",
};

export const solutions = [
  {
    href: "/solutions/financial-institutions",
    label: "Lenders and debt buyers",
    blurb: "Servicing orchestration for consumer and specialty finance portfolios.",
  },
  {
    href: "/solutions/collection-agencies",
    label: "Collection agencies",
    blurb: "An intelligence layer on top of the systems your team already runs.",
  },
  {
    href: "/solutions/small-businesses",
    label: "Small businesses",
    blurb: "Receivables and payables in one view.",
  },
  {
    href: "/solutions/individuals",
    label: "Individuals",
    blurb: "A preview of a clearer, calmer repayment experience.",
  },
] as const;

export const nav = [
  { href: "/platform", label: "Platform" },
  { href: "/platform#how-it-works", label: "How it works" },
  { href: "/company", label: "Company" },
] as const;

export const footerGroups = [
  {
    title: "Product",
    links: [
      { href: "/platform", label: "Platform overview" },
      { href: "/platform#how-it-works", label: "How it works" },
      { href: "/integrations", label: "Integrations" },
      { href: "/trust", label: "Trust & security" },
      { href: "/#calculator", label: "Recovery calculator" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { href: "/solutions/financial-institutions", label: "Lenders & debt buyers" },
      { href: "/solutions/collection-agencies", label: "Collection agencies" },
      { href: "/solutions/small-businesses", label: "Small businesses" },
      { href: "/solutions/individuals", label: "Individuals" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/company", label: "About" },
      { href: "/contact", label: "Become a design partner" },
      { href: "/faq", label: "FAQ" },
      { href: "/privacy", label: "Privacy (draft)" },
      { href: "/terms", label: "Terms (draft)" },
    ],
  },
] as const;
