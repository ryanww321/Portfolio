import type { ProjectId } from "@/lib/types";

/** Dealer.com has no project card of its own, so the flow can also point to the job's page. */
export type FlowMatchId = ProjectId | "dealer-com";

type FlowOption = {
  label: string;
  matches: FlowMatchId[];
  /** The prefilled email's subject and first line. */
  subject: string;
  opening: string;
};

type FlowReason = {
  label: string;
  /** How the answer reads in the side panel. */
  short: string;
  /** The follow-up. A reason without one goes straight to its matches. */
  next?: { fact: string; question: string; options: FlowOption[] };
  matches?: FlowMatchId[];
  subject?: string;
  opening?: string;
};

export const flowReasons: FlowReason[] = [
  {
    label: "I'm hiring for a role",
    short: "Hiring",
    next: {
      fact: "The role",
      question: "What is the role mostly about?",
      options: [
        {
          label: "Salesforce and Omnistudio",
          matches: ["texas", "ohio"],
          subject: "A Salesforce and Omnistudio role",
          opening: "I'm hiring for a role that is mostly Salesforce and Omnistudio.",
        },
        {
          label: "AI-assisted delivery",
          matches: ["ai-delivery", "swiftpass"],
          subject: "An AI-assisted delivery role",
          opening: "I'm hiring for a role that is mostly AI-assisted delivery.",
        },
        {
          label: "Web development",
          matches: ["swiftpass"],
          subject: "A web development role",
          opening: "I'm hiring for a role that is mostly web development.",
        },
        {
          label: "Leading implementations",
          matches: ["dealer-com", "texas"],
          subject: "An implementation lead role",
          opening: "I'm hiring for a role that is mostly leading implementations.",
        },
      ],
    },
  },
  {
    label: "I have a system problem",
    short: "System problem",
    next: {
      fact: "Problem",
      question: "What is the problem?",
      options: [
        {
          label: "An old system has to be replaced",
          matches: ["texas", "virginia"],
          subject: "Replacing an old system",
          opening: "We have an old system that has to be replaced.",
        },
        {
          label: "Several systems should be one",
          matches: ["ohio"],
          subject: "Turning several systems into one",
          opening: "We have several systems that should be one.",
        },
        {
          label: "People need an easier way to apply or register",
          matches: ["texas"],
          subject: "An easier way to apply or register",
          opening: "People need an easier way to apply or register with us.",
        },
        {
          label: "Balances don't keep up with invoices",
          matches: ["purchase-orders"],
          subject: "Keeping balances in step with invoices",
          opening: "Our balances don't keep up with our invoices.",
        },
      ],
    },
  },
  {
    label: "I'm just looking around",
    short: "Looking around",
    matches: ["purchase-orders", "ai-delivery"],
    subject: "Hello from your portfolio",
    opening: "I was looking around your portfolio.",
  },
];
