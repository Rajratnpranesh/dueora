export type Turn = { who: "assistant" | "customer"; text: string };

export const stageLabels = [
  "Customer response received",
  "Intent identified",
  "Policy evaluated",
  "Available options reviewed",
  "Human support offered when appropriate",
  "Account record updated",
] as const;

/** A stage lights up once this many turns of the conversation have been shown. */
export const stageAfterTurns = [2, 2, 3, 3, 3, 5] as const;

export type Scenario = {
  id: "pay" | "plan" | "help";
  label: string;
  summary: string;
  turns: Turn[];
  /** One detail line per stage, in the order of stageLabels. `{channel}` is replaced. */
  stages: [string, string, string, string, string, string];
  escalated?: boolean;
};

const opening = (balance: string) =>
  `Hi Jordan, this is a message about your account with Sample Lending Co. Your balance is ${balance}. You can reply here to pay, ask a question or tell us if something has changed.`;

/** Fictional customer, creditor and amounts. Scripted, not generated live. */
export const scenarios: Scenario[] = [
  {
    id: "pay",
    label: "Wants to pay",
    summary: "A customer wants to make a payment.",
    turns: [
      { who: "assistant", text: opening("$240.00") },
      { who: "customer", text: "Thanks. I can pay that today. How do I do it?" },
      { who: "assistant", text: "Happy to help. Here is a secure link to pay the $240.00 balance. You'll get a confirmation as soon as it goes through." },
      { who: "customer", text: "Done." },
      { who: "assistant", text: "Thank you, Jordan. Your payment is confirmed and your account is up to date." },
    ],
    stages: [
      "Reply received by {channel}, inside the permitted window.",
      "Wants to pay in full.",
      "A payment link is permitted for this account.",
      "Pay in full today: customer directed to the payment interface.",
      "Not needed here. A person is available on request.",
      "Payment confirmed and synced to the source system.",
    ],
  },
  {
    id: "plan",
    label: "Can't afford the full payment",
    summary: "A customer requests a more manageable repayment arrangement.",
    turns: [
      { who: "assistant", text: opening("$1,180.00") },
      { who: "customer", text: "I want to sort this out, but I can't pay it all at once." },
      { who: "assistant", text: "That's okay. For your account, the available options are 4 payments of $295.00 or 8 payments of $147.50. Would either of those work for you?" },
      { who: "customer", text: "8 payments would work." },
      { who: "assistant", text: "Done. Your first payment of $147.50 is due on the 15th. I'll send a reminder two days before, and you can change your reminder preferences at any time." },
    ],
    stages: [
      "Reply received by {channel}, inside the permitted window.",
      "Cannot afford the full payment; wants to pay over time.",
      "Arrangements are permitted for this account.",
      "Two approved arrangements offered; the customer chose 8 payments.",
      "Not needed here. A person is available on request.",
      "8-payment schedule recorded. Reminder preferences saved.",
    ],
  },
  {
    id: "help",
    label: "Disputes or needs help",
    summary: "A customer disputes the balance or requests hardship assistance.",
    escalated: true,
    turns: [
      { who: "assistant", text: opening("$2,975.00") },
      { who: "customer", text: "I don't think that amount is right. And I lost my job last month, so I can't pay right now anyway." },
      { who: "assistant", text: "I'm sorry you're dealing with that. I've noted that you're questioning the balance, and I've paused reminders while a person reviews your account." },
      { who: "customer", text: "What happens next?" },
      { who: "assistant", text: "A member of the team will review the balance and contact you by {channel}. I can't promise a particular outcome, but nothing more is needed from you today." },
    ],
    stages: [
      "Reply received by {channel}, inside the permitted window.",
      "Dispute and hardship both indicated.",
      "Sensitive case: automation is required to stop.",
      "No options offered automatically while the balance is in question.",
      "Escalated to a person. Standard outreach paused.",
      "Dispute and assistance request recorded for audit.",
    ],
  },
];

export const channels = [
  { id: "voice", label: "Voice", noun: "phone", style: "voice" },
  { id: "sms", label: "SMS", noun: "text message", style: "bubbles" },
  { id: "email", label: "Email", noun: "email", style: "thread" },
  { id: "chat", label: "Chat", noun: "chat", style: "bubbles" },
  { id: "portal", label: "Customer portal", noun: "the portal", style: "thread" },
] as const;

export type ChannelId = (typeof channels)[number]["id"];
