export const businessTypes = [
  "Consumer lender",
  "Specialty finance",
  "Debt buyer",
  "Collection agency",
  "Fintech or servicer",
  "Small or mid-sized business",
  "Investor",
  "Other",
] as const;

export const challenges = [
  "Recovery performance",
  "Cost of manual operations",
  "Fragmented systems and integration",
  "Customer repayment experience",
  "Compliance oversight and reporting",
  "Overdue invoices and receivables",
  "Something else",
] as const;

export type InquiryInput = {
  name: string;
  email: string;
  company: string;
  title: string;
  businessType: string;
  challenge: string;
  size: string;
  message: string;
  consent: boolean;
};

export type InquiryErrors = Partial<Record<keyof InquiryInput, string>>;

export const emptyInquiry: InquiryInput = {
  name: "",
  email: "",
  company: "",
  title: "",
  businessType: "",
  challenge: "",
  size: "",
  message: "",
  consent: false,
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const limits: Record<Exclude<keyof InquiryInput, "consent">, number> = {
  name: 120,
  email: 200,
  company: 160,
  title: 120,
  businessType: 60,
  challenge: 80,
  size: 80,
  message: 3000,
};

function str(v: unknown) {
  return typeof v === "string" ? v.trim() : "";
}

/** Coerce unknown input into the inquiry shape. Used on both client and server. */
export function normalizeInquiry(raw: unknown): InquiryInput {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    name: str(r.name),
    email: str(r.email),
    company: str(r.company),
    title: str(r.title),
    businessType: str(r.businessType),
    challenge: str(r.challenge),
    size: str(r.size),
    message: str(r.message),
    consent: r.consent === true,
  };
}

export function validateInquiry(v: InquiryInput): InquiryErrors {
  const e: InquiryErrors = {};
  if (!v.name) e.name = "Enter your name.";
  if (!v.email) e.email = "Enter your work email.";
  else if (!EMAIL.test(v.email)) e.email = "Enter a valid email address, like name@company.com.";
  if (!v.company) e.company = "Enter your company name.";
  if (!v.title) e.title = "Enter your role.";
  if (!v.businessType) e.businessType = "Select a business type.";
  else if (!(businessTypes as readonly string[]).includes(v.businessType))
    e.businessType = "Select a business type from the list.";
  if (!v.challenge) e.challenge = "Select your primary challenge.";
  else if (!(challenges as readonly string[]).includes(v.challenge))
    e.challenge = "Select a challenge from the list.";
  if (!v.consent) e.consent = "Please confirm we may contact you about this inquiry.";

  (Object.keys(limits) as (keyof typeof limits)[]).forEach((k) => {
    if (!e[k] && v[k].length > limits[k]) e[k] = `Keep this under ${limits[k]} characters.`;
  });
  return e;
}
