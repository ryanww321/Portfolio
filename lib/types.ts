import type { DrawingName } from "@/components/work/Drawing";

export type Fact = {
  value: string;
  label: string;
};

/** One titled row, such as "Data architecture" and what Ryan did about it. */
export type WorkRow = {
  title: string;
  text: string;
};

/** A project shown on the home page and on its employer's page. */
export type Project = {
  id: ProjectId;
  /** Who it was for, as shown above the title. */
  context: string;
  title: string;
  summary: string;
  /** One line for the guided flow's results. */
  reason: string;
  drawing: DrawingName;
  href: string;
};

export type ProjectId = "purchase-orders" | "ai-delivery" | "texas" | "virginia" | "ohio" | "swiftpass";

export type Certification = {
  title: string;
  issued: string;
  credentialUrl: string;
};

export type Education = {
  title: string;
  school: string;
  year?: string;
  credentialUrl?: string;
};
