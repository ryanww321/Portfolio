import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const shareImageSize = { width: 1200, height: 630 };

/** The picture shown when a page's link is shared. The image renderer can't use the site's web font, so it has its own cuts. */
export async function renderShareImage({ title, detail }: { title: string; detail: string }) {
  const [heading, text] = await Promise.all([
    readFile(join(process.cwd(), "app/_fonts/Archivo-CondensedExtraBold.ttf")),
    readFile(join(process.cwd(), "app/_fonts/Archivo-Medium.ttf")),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#e8590c", color: "#0f1113", fontFamily: "Text" }}>
        <div
          style={{
            width: "100%",
            height: 26,
            backgroundImage: "repeating-linear-gradient(-45deg, #16191c 0px, #16191c 28px, #e8590c 28px, #e8590c 56px)",
          }}
        />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "52px 64px 56px" }}>
          <div style={{ display: "flex", maxWidth: 1072, fontFamily: "Heading", fontSize: title.length > 40 ? 118 : 138, lineHeight: 0.95, letterSpacing: "-0.01em" }}>
            {/* Non-breaking hyphens, so "29-year-old" stays on one line. */}
            {title.replace(/-/g, "\u2011")}
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 48 }}>
            <div style={{ display: "flex", fontFamily: "Heading", fontSize: 52, lineHeight: 1, textTransform: "uppercase", whiteSpace: "nowrap" }}>
              {siteConfig.name}
            </div>
            <div style={{ display: "flex", fontSize: 32, lineHeight: 1.25, textAlign: "right" }}>{detail}</div>
          </div>
        </div>
      </div>
    ),
    {
      ...shareImageSize,
      fonts: [
        { name: "Heading", data: heading, weight: 800 },
        { name: "Text", data: text, weight: 500 },
      ],
    },
  );
}
