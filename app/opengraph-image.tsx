import { renderShareImage, shareImageSize } from "@/lib/shareImage";
import { siteConfig } from "@/lib/site";

export const alt = siteConfig.title;
export const size = shareImageSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderShareImage({
    title: "I take Salesforce systems from data model to Production.",
    detail: "Solutions Engineer, JC Davis Power",
  });
}
