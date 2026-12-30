export type ModeId = "lender" | "business" | "individual";
export type GroupId = "integration" | "intelligence" | "engagement" | "finops" | "support";

export const modes: { id: ModeId; label: string; start: string; blurb: string }[] = [
  { id: "lender", label: "Financial institutions", start: "policy", blurb: "Portfolio servicing across every channel, inside policies you approve." },
  { id: "business", label: "Small businesses", start: "ar", blurb: "Receivables and payables, connected to the books you already keep." },
  { id: "individual", label: "Consumers", start: "portal", blurb: "A clear view of what's owed, the options available and how to get help." },
];

export const groups: { id: GroupId; label: string }[] = [
  { id: "integration", label: "Integration" },
  { id: "intelligence", label: "Intelligence" },
  { id: "engagement", label: "Engagement" },
  { id: "finops", label: "Financial operations" },
  { id: "support", label: "Support and assistance" },
];

export type Module = {
  id: string;
  group: GroupId;
  name: string;
  modes: ModeId[];
  desc: string;
  input: string;
  output: string;
  review: string;
  links: string[];
  future?: boolean;
};

const L: ModeId = "lender";
const B: ModeId = "business";
const I: ModeId = "individual";

export const modules: Module[] = [
  // Integration
  { id: "api", group: "integration", name: "APIs", modes: [L, B], desc: "Real-time connection to systems that offer a modern API.", input: "account.updated from a loan system", output: "Normalized account event", review: "Fields and formats are validated on every call.", links: ["orchestration", "reconciliation"] },
  { id: "webhooks", group: "integration", name: "Webhooks", modes: [L, B], desc: "Events pushed in both directions as accounts change.", input: "payment.posted from a processor", output: "Event queued for orchestration", review: "Signatures are verified and duplicates dropped.", links: ["orchestration", "payments"] },
  { id: "csv", group: "integration", name: "CSV", modes: [L, B], desc: "File uploads for teams that work from exports.", input: "open_invoices.csv", output: "One validated event per row", review: "Rows that fail checks are quarantined and reported.", links: ["orchestration", "ar"] },
  { id: "sftp", group: "integration", name: "SFTP", modes: [L], desc: "Scheduled secure file exchange for batch-based platforms.", input: "Nightly placement file", output: "Batch receipt and sync log", review: "Record counts and totals are reconciled per file.", links: ["orchestration", "reporting"] },
  { id: "legacy", group: "integration", name: "Legacy adapters", modes: [L, B], desc: "Custom mappings for older systems without standard interfaces.", input: "Fixed-width export", output: "Normalized account event", review: "Each field mapping is signed off with the client.", links: ["orchestration"] },

  // Intelligence
  { id: "orchestration", group: "intelligence", name: "Account orchestration", modes: [L, B, I], desc: "Works out what should happen next for each account, and when.", input: "Validated account event", output: "Proposed next action", review: "Every proposal passes policy controls before anything is sent.", links: ["policy", "conversation", "repayment"] },
  { id: "conversation", group: "intelligence", name: "AI conversation engine", modes: [L, B, I], desc: "Understands what a customer is saying and drafts a clear, respectful reply.", input: "Customer message or call", output: "Detected intent and reply", review: "Replies stay inside approved language. Unclear intent escalates.", links: ["voice", "sms", "email", "chat", "policy"] },
  { id: "repayment", group: "intelligence", name: "Repayment logic", modes: [L, B, I], desc: "Finds the arrangements the creditor has approved for this account.", input: "Request to pay over time", output: "List of approved options", review: "It cannot offer terms outside the approved range.", links: ["arrangements", "policy", "hardship"] },
  { id: "policy", group: "intelligence", name: "Policy controls", modes: [L, B, I], desc: "Decides whether a proposed action is permitted for this account, channel and time.", input: "Proposed action", output: "Allowed, held, or sent to review", review: "Deterministic rules make this decision, not a model.", links: ["orchestration", "escalation", "monitoring"] },
  { id: "escalation", group: "intelligence", name: "Human escalation", modes: [L, B, I], desc: "Hands sensitive or uncertain cases to a person, with the full history.", input: "Dispute, hardship or low confidence", output: "Review task for a person", review: "Automation stops until that person decides.", links: ["policy", "disputes", "hardship"] },
  { id: "monitoring", group: "intelligence", name: "Monitoring", modes: [L, B], desc: "Watches decisions and conversations for quality and exceptions.", input: "Every decision and message", output: "Quality and exception reports", review: "Sampled conversations are evaluated against set standards.", links: ["policy", "reporting"] },

  // Engagement
  { id: "voice", group: "engagement", name: "Voice", modes: [L, B], desc: "AI voice conversations for reminders, questions and arrangements.", input: "Approved call task", output: "Transcript and outcome", review: "Contact window and consent are checked before dialing.", links: ["conversation", "policy"] },
  { id: "sms", group: "engagement", name: "SMS", modes: [L, B, I], desc: "Two-way text messaging.", input: "Approved message", output: "Delivery status and reply", review: "Opt-outs are honored immediately, on every channel.", links: ["conversation", "policy"] },
  { id: "email", group: "engagement", name: "Email", modes: [L, B, I], desc: "Two-way email with links to self-service options.", input: "Approved message", output: "Delivery status and reply", review: "Templates are approved by the client before launch.", links: ["conversation", "ar"] },
  { id: "chat", group: "engagement", name: "Chat", modes: [L, B, I], desc: "Web chat that picks up where other channels left off.", input: "Customer opens chat", output: "Conversation with shared context", review: "A request for a person ends the automated exchange.", links: ["conversation", "escalation"] },
  { id: "portal", group: "engagement", name: "Portal", modes: [L, B, I], desc: "Self-service view of balances, options and requests.", input: "Customer signs in", output: "Payment, arrangement or request", review: "Identity is verified before account details are shown.", links: ["payments", "arrangements", "disputes"] },
  { id: "mail", group: "engagement", name: "Approved mail", modes: [L], desc: "Physical letters where a written notice is appropriate.", input: "Written notice needed", output: "Letter queued from a template", review: "Template and timing are approved by the client.", links: ["policy"] },

  // Financial operations
  { id: "payments", group: "finops", name: "Payments", modes: [L, B, I], desc: "Directs customers to a payment interface and records the result.", input: "Customer authorizes a payment", output: "Payment confirmation", review: "Nothing is taken without the customer's authorization.", links: ["reconciliation", "portal"] },
  { id: "arrangements", group: "finops", name: "Repayment arrangements", modes: [L, B, I], desc: "Sets up and tracks a schedule the customer has chosen.", input: "Selected arrangement", output: "Schedule and reminders", review: "Terms are checked against approved limits.", links: ["repayment", "payments"] },
  { id: "reconciliation", group: "finops", name: "Reconciliation", modes: [L, B], desc: "Matches payments to accounts and writes them back.", input: "Payment confirmation", output: "Source system updated", review: "Mismatches go to an exception queue for a person.", links: ["api", "payments", "reporting"] },
  { id: "reporting", group: "finops", name: "Reporting", modes: [L, B], desc: "Account-level and portfolio-level views of what happened.", input: "Outcomes and interactions", output: "Account and portfolio reports", review: "Every figure traces back to the audit trail.", links: ["monitoring", "reconciliation"] },
  { id: "ar", group: "finops", name: "Accounts receivable", modes: [B], desc: "Tracks open invoices and follows up on overdue ones.", input: "Open invoices", output: "Follow-up schedule and status", review: "The business approves the reminder cadence.", links: ["csv", "email", "payments", "disputes"] },
  { id: "ap", group: "finops", name: "Accounts payable", modes: [B], desc: "Keeps bills, due dates and cash requirements in view.", input: "Bills and due dates", output: "Payment plan against available cash", review: "The business approves every payment.", links: ["payments", "reporting"] },

  // Support and assistance
  { id: "disputes", group: "support", name: "Dispute management", modes: [L, B, I], desc: "Captures a dispute and stops outreach while it is reviewed.", input: "Customer questions a balance", output: "Dispute case, outreach paused", review: "A person reviews every dispute.", links: ["escalation", "portal"] },
  { id: "hardship", group: "support", name: "Hardship workflows", modes: [L, I], desc: "Responds when a customer's circumstances have changed.", input: "Customer reports a change", output: "Assistance request for review", review: "A person confirms the options. Nothing is promised automatically.", links: ["escalation", "repayment", "employment"] },
  { id: "legal", group: "support", name: "Independent legal referrals", modes: [B, I], desc: "Points people toward independent legal professionals. Dueora gives no legal advice.", input: "Opt-in request for legal help", output: "Referral to an independent professional", review: "Always opt-in. A future capability, dependent on partnerships.", links: ["disputes"], future: true },
  { id: "employment", group: "support", name: "Employment resources", modes: [I], desc: "Connects people with independent job and income resources.", input: "Opt-in request", output: "Links to independent resources", review: "Never a condition of any repayment option. A future capability.", links: ["hardship"], future: true },
];

export const existingSystems = ["Loan management systems", "Collections platforms", "Accounting software", "ERP", "CRM", "Payment processors"] as const;
export const financialOutputs = ["Account updates", "Payments", "Repayment arrangements", "Dispute workflows", "Assistance requests"] as const;

export const alwaysOn = [
  "Identity verification",
  "Communication permissions",
  "Policy enforcement",
  "Audit trail",
  "Encryption and access control",
] as const;
