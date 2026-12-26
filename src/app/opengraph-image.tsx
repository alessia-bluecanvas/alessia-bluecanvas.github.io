import { ImageResponse } from "next/og";
import { personalInfo } from "@/data/personal";

export const dynamic = "force-static";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F4F3EE",
          color: "#151515",
          padding: "64px",
          border: "16px solid #151515",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#575752",
          }}
        >
          <span>THE ANATOMY OF DESIGN</span>
          <span style={{ color: "#C63310" }}>{personalInfo.studioName}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 600,
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
              maxWidth: "900px",
            }}
          >
            {personalInfo.headline}
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#575752", maxWidth: "780px" }}>
            {`${personalInfo.realName} — ${personalInfo.role}`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #D8D7D1",
            paddingTop: "24px",
            fontSize: 20,
            color: "#575752",
          }}
        >
          <span>Ricerca UX · Interfacce · Prototipi</span>
          <div
            style={{
              width: 24,
              height: 24,
              backgroundColor: "#FF4D24",
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
