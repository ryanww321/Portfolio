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
    label: "A kind of work you do",
    short: "A kind of work",
    next: {
      fact: "Kind",
      question: "Which kind of work?",
      options: [
        {
          label: "Salesforce and Omnistudio",
          matches: ["texas", "ohio"],
          subject: "Your Salesforce and Omnistudio work",
          opening: "I was reading about your Salesforce and Omnistudio work.",
        },
        {
          label: "AI-assisted delivery",
          matches: ["ai-delivery", "swiftpass"],
          subject: "Your AI-assisted delivery work",
          opening: "I was reading about your AI-assisted delivery work.",
        },
        {
          label: "Web development",
          matches: ["swiftpass"],
          subject: "Your web development work",
          opening: "I was reading about your web development work.",
        },
        {
          label: "Leading implementations",
          matches: ["dealer-com", "texas"],
          subject: "How you lead implementations",
          opening: "I was reading about how you lead implementations.",
        },
      ],
    },
  },
  {
    label: "A problem you've worked on",
    short: "A problem",
    next: {
      fact: "Problem",
      question: "Which problem?",
      options: [
        {
          label: "Replacing an old system",
          matches: ["texas", "virginia"],
          subject: "Replacing an old system",
          opening: "I was reading about your work on replacing old systems.",
        },
        {
          label: "Turning several systems into one",
          matches: ["ohio"],
          subject: "Turning several systems into one",
          opening: "I was reading about how you turned several systems into one.",
        },
        {
          label: "Making it easier to apply or register",
          matches: ["texas"],
          subject: "Making it easier to apply or register",
          opening: "I was reading about how you made it easier to apply and register.",
        },
        {
          label: "Keeping balances in step with invoices",
          matches: ["purchase-orders"],
          subject: "Keeping balances in step with invoices",
          opening: "I was reading about how you keep balances in step with invoices.",
        },
      ],
    },
  },
  {
    label: "I'm just looking around",
    short: "A look around",
    matches: ["purchase-orders", "ai-delivery"],
    subject: "Hello from your portfolio",
    opening: "I was looking around your portfolio.",
  },
];
