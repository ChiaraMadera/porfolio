import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#000000",
          display: "flex",
          padding: 40,
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            flex: 1,
            background: "#0a0a0a",
            border: "2px solid #e8912d",
            borderRadius: 16,
            padding: "56px 64px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              color: "#888888",
              fontSize: 22,
            }}
          >
            <span>~/portfolio</span>
            <span style={{ color: "#4ade80" }}>● {profile.status}</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div
              style={{
                fontSize: 72,
                fontWeight: 700,
                color: "#e8912d",
                lineHeight: 1.05,
              }}
            >
              {profile.name}
            </div>
            <div style={{ fontSize: 34, color: "#ededed" }}>{profile.role}</div>
            <div style={{ fontSize: 26, color: "#f3c37a", marginTop: 4 }}>
              {profile.mainStack}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              color: "#888888",
              fontSize: 22,
              borderTop: "1px solid #242424",
              paddingTop: 24,
            }}
          >
            <span>{profile.location}</span>
            <span>github.com/{profile.links.githubHandle}</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
