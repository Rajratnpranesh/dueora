/** Synthetic sample data for the Dueora Business preview. Four steps = one sample week. */

export type Item = {
  id: string;
  party: string;
  amount: number;
  note: string;
  /** Status at each step of the sample week. */
  statuses: [string, string, string, string];
  /** What happened at each step. */
  activity: [string, string, string, string];
};

export const STEPS = 4;

export const receivables: Item[] = [
  {
    id: "INV-1042",
    party: "Sample customer A",
    amount: 12400,
    note: "47 days overdue",
    statuses: ["Overdue", "Reminder sent", "Plan scheduled", "Plan scheduled"],
    activity: [
      "Invoice imported from accounting system",
      "Authorized reminder sent by email",
      "Customer chose an approved 3-installment plan",
      "First installment scheduled for the 15th",
    ],
  },
  {
    id: "INV-1047",
    party: "Sample customer B",
    amount: 6850,
    note: "31 days overdue",
    statuses: ["Overdue", "Reminder sent", "Paid", "Paid"],
    activity: [
      "Invoice imported from accounting system",
      "Authorized reminder sent by SMS",
      "Payment received in full",
      "Payment reconciled and written back to the books",
    ],
  },
  {
    id: "INV-1051",
    party: "Sample customer C",
    amount: 3200,
    note: "18 days overdue",
    statuses: ["Overdue", "Reminder sent", "Disputed", "Referred for review"],
    activity: [
      "Invoice imported from accounting system",
      "Authorized reminder sent by email",
      "Customer disputes the delivered quantity; reminders paused",
      "Dispute referred to you for review, with the message history attached",
    ],
  },
  {
    id: "INV-1055",
    party: "Sample customer D",
    amount: 9975,
    note: "12 days overdue",
    statuses: ["Outstanding", "Outstanding", "Reminder sent", "Paid"],
    activity: [
      "Invoice imported from accounting system",
      "Inside the grace period you set; no action",
      "Authorized reminder sent by email",
      "Payment received in full",
    ],
  },
  {
    id: "INV-1058",
    party: "Sample customer E",
    amount: 1480,
    note: "3 days overdue",
    statuses: ["Outstanding", "Outstanding", "Outstanding", "Scheduled"],
    activity: [
      "Invoice imported from accounting system",
      "Inside the grace period you set; no action",
      "Inside the grace period you set; no action",
      "Customer scheduled a payment through the request link",
    ],
  },
];

export const payables: Item[] = [
  {
    id: "BILL-208",
    party: "Sample supplier",
    amount: 8200,
    note: "Due in 3 days",
    statuses: ["Due soon", "Due soon", "Scheduled", "Paid"],
    activity: [
      "Bill imported from accounting system",
      "Reminder sent to you",
      "You scheduled the payment",
      "Payment confirmation recorded",
    ],
  },
  {
    id: "BILL-211",
    party: "Sample landlord",
    amount: 4500,
    note: "Due in 6 days",
    statuses: ["Upcoming", "Upcoming", "Scheduled", "Scheduled"],
    activity: [
      "Bill imported from accounting system",
      "Added to the cash-flow forecast",
      "You scheduled the payment for the due date",
      "Waiting for the due date",
    ],
  },
  {
    id: "BILL-214",
    party: "Sample freight company",
    amount: 6300,
    note: "Due in 12 days",
    statuses: ["Upcoming", "Terms requested", "Revised terms", "Scheduled"],
    activity: [
      "Bill imported from accounting system",
      "You asked for revised terms (where the supplier supports it)",
      "Supplier agreed to split the bill in two",
      "Both payments scheduled around expected cash",
    ],
  },
  {
    id: "BILL-219",
    party: "Sample software vendor",
    amount: 1150,
    note: "Due in 9 days",
    statuses: ["Upcoming", "Upcoming", "Upcoming", "Scheduled"],
    activity: [
      "Bill imported from accounting system",
      "Added to the cash-flow forecast",
      "No action needed yet",
      "You scheduled the payment",
    ],
  },
];

export const aging = [
  { label: "Not yet due", amount: 150395 },
  { label: "1–30 days", amount: 14655 },
  { label: "31–60 days", amount: 19250 },
  { label: "60+ days", amount: 0 },
];

export const forecast = [
  { week: "Wk 1", inflow: 31, outflow: 22 },
  { week: "Wk 2", inflow: 24, outflow: 30 },
  { week: "Wk 3", inflow: 38, outflow: 19 },
  { week: "Wk 4", inflow: 27, outflow: 26 },
  { week: "Wk 5", inflow: 42, outflow: 24 },
  { week: "Wk 6", inflow: 35, outflow: 31 },
];

export const calendar: { day: number; kind?: "in" | "out" | "both" }[] = [
  { day: 3 }, { day: 4, kind: "in" }, { day: 5 }, { day: 6, kind: "out" }, { day: 7 }, { day: 8 }, { day: 9 },
  { day: 10, kind: "both" }, { day: 11 }, { day: 12, kind: "in" }, { day: 13 }, { day: 14, kind: "out" }, { day: 15, kind: "in" }, { day: 16 },
];

export const packet = ["Signed contract", "Invoice and delivery record", "Message history"] as const;

export type Tone = "done" | "progress" | "review" | "open";

export function tone(status: string): Tone {
  if (status === "Paid") return "done";
  if (/Disputed|Referred/.test(status)) return "review";
  if (/Scheduled|Plan|Revised|Reminder|Terms/.test(status)) return "progress";
  return "open";
}
