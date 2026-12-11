import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = site.meta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Dark theme token values (ImageResponse cannot read CSS variables).
const BG = "#0B0B0C";
const TEXT = "#EDEAE3";
const MUTED = "#8E8B84";
const ACCENT = "#FF5B1F";

export default function Image() {
  const headline = site.hero.headline.flat();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: BG,
          padding: 80,
        }}
      >
        <div style={{ display: "flex", color: MUTED, fontSize: 26, letterSpacing: 3 }}>
          {site.meta.title.toUpperCase()}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", fontSize: 92, lineHeight: 1.05, color: TEXT }}>
          {headline.map((seg, i) => (
            <span
              key={i}
              style={{
                color: seg.em ? ACCENT : TEXT,
                fontStyle: seg.em ? "italic" : "normal",
                whiteSpace: "pre",
              }}
            >
              {seg.text}
              {i === 0 ? " " : ""}
            </span>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
