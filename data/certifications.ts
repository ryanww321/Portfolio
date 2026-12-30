import type { Certification, Education } from "@/lib/types";

const salesforceTrailblazerUrl = "https://www.salesforce.com/trailblazer/ryanwhitcomb";

export const salesforceCertifications: Certification[] = [
  { title: "Agentforce Specialist", issued: "2026", credentialUrl: salesforceTrailblazerUrl },
  { title: "Omnistudio Consultant", issued: "2022", credentialUrl: salesforceTrailblazerUrl },
  { title: "Administrator", issued: "2021", credentialUrl: salesforceTrailblazerUrl },
];

export const education: Education[] = [
  {
    title: "Full Stack Web Development Certificate",
    school: "Southern Methodist University",
    year: "2020",
    credentialUrl: "https://www.credly.com/badges/34052f04-acd4-44f0-a831-505b6e4a0831/",
  },
  { title: "BS Finance", school: "Texas A&M University" },
];
