import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Tuitx — The Smartest Way to Test & Teach";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const mark = await readFile(join(process.cwd(), "public/brand/logo-mark.png"));
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0A0C16 0%, #1E1B4B 60%, #312E81 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={markSrc} width={76} height={75} alt="" />
          <div style={{ fontSize: 48, fontWeight: 800 }}>Tuitx</div>
        </div>
        <div style={{ marginTop: 48, fontSize: 76, fontWeight: 800, lineHeight: 1.05, display: "flex", flexWrap: "wrap" }}>
          The Smartest Way to&nbsp;
          <span style={{ color: "#A5B4FC" }}>Test &amp; Teach</span>
        </div>
        <div style={{ marginTop: 32, fontSize: 30, color: "#A7AFC6", maxWidth: 950 }}>
          AI quizzes in 10 seconds · live classroom battles · deep per-student reports
        </div>
      </div>
    ),
    size,
  );
}
