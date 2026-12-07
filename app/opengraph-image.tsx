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
          background: "#08070a",
          display: "flex",
          padding: 40,
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            flex: 1,
            background: "#0f0e12",
            border: "1px solid rgba(242, 155, 196, 0.52)",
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
              color: "#8a8792",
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
                color: "#f29bc4",
                lineHeight: 1.05,
              }}
            >
              {profile.name}
            </div>
            <div style={{ fontSize: 34, color: "#ecebef" }}>{profile.role}</div>
            <div style={{ fontSize: 26, color: "#f7c3dc", marginTop: 4 }}>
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
