export const scenes = [
  {
    id: "fragmentation",
    name: "Fragmentation",
    title: "Six systems. No shared picture.",
    body: "Servicing software, accounting, CRM, payments and outreach vendors each hold part of the account. Staff bridge the gaps by hand, customers get mixed messages, and nobody sees the whole portfolio.",
  },
  {
    id: "connection",
    name: "Connection",
    title: "Connect what you already run.",
    body: "The integration layer meets each system where it is: APIs and webhooks where they exist, secure CSV and SFTP batches where they don't. Nothing is migrated, and your system stays the record of truth.",
  },
  {
    id: "intelligence",
    name: "Intelligence",
    title: "Decide the next appropriate step.",
    body: "Every account is validated, then checked against policies you approve. AI proposes the next step, deterministic rules decide whether it's allowed, and sensitive cases go to a person.",
  },
  {
    id: "engagement",
    name: "Engagement",
    title: "Reach out the way the customer prefers.",
    body: "An authorized reminder goes out in a permitted window. When the customer says they've lost their job, the conversation changes: options approved for the account, or a person to talk to.",
  },
  {
    id: "resolution",
    name: "Resolution",
    title: "Write every outcome back.",
    body: "Account status, payment records, reporting and audit history are reconciled and synchronized to the source systems. What happened, and why, is on the record.",
  },
  {
    id: "expansion",
    name: "Expansion",
    title: "One network, three audiences.",
    body: "The same engine serves the institutions that extend credit, the businesses waiting to be paid, and the people working out how to repay. Choose one to explore.",
  },
] as const;

export const audiences = [
  { id: "recover", label: "Financial institutions", product: "Dueora Recover" },
  { id: "business", label: "Small businesses", product: "Dueora Business" },
  { id: "wallet", label: "Individuals", product: "Dueora Wallet" },
] as const;

export type AudienceId = (typeof audiences)[number]["id"];

/** Fired when a visitor picks an audience; the product tabs listen for it. */
export const AUDIENCE_EVENT = "dueora:audience";
