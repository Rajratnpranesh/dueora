import { ImageResponse } from "next/og";

export const alt = "Dueora — Good for business. Better for people.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#102B29",
          color: "#F6F5EE",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 32 32">
            <path d="M5.2 19.6A11.2 11.2 0 0 1 20.9 5.5" stroke="#F6F5EE" strokeWidth="5.2" strokeLinecap="round" fill="none" />
            <path d="M26.8 12.4A11.2 11.2 0 0 1 11.1 26.5" stroke="#B5E8C8" strokeWidth="5.2" strokeLinecap="round" fill="none" />
          </svg>
          <div style={{ fontSize: 56, fontWeight: 600, letterSpacing: -2.5 }}>dueora</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 600, letterSpacing: -4, lineHeight: 1.02 }}>Good for business.</div>
          <div style={{ fontSize: 84, fontWeight: 600, letterSpacing: -4, lineHeight: 1.02, color: "#B5E8C8" }}>
            Better for people.
          </div>
          <div style={{ marginTop: 32, fontSize: 30, color: "rgba(246,245,238,0.7)" }}>
            AI-powered collections and payments, designed around the people behind every balance.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
