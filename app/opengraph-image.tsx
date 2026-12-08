import { ImageResponse } from "next/og";
import { JOB_TITLE, SITE_NAME } from "@/lib/site";

export const alt = `${SITE_NAME} — ${JOB_TITLE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Raised / sunken 3D edges drawn with borders (the image renderer has no inset shadows).
const raised = {
  borderTop: "3px solid #ffffff",
  borderLeft: "3px solid #ffffff",
  borderRight: "3px solid #0a0a0a",
  borderBottom: "3px solid #0a0a0a",
};
const sunken = {
  borderTop: "3px solid #808080",
  borderLeft: "3px solid #808080",
  borderRight: "3px solid #ffffff",
  borderBottom: "3px solid #ffffff",
};

// Shared preview card for every route (Open Graph + Twitter fallback).
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#008080",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 1000,
            background: "#c0c0c0",
            padding: 6,
            ...raised,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: 52,
              padding: "0 10px 0 16px",
              color: "#ffffff",
              fontSize: 28,
              fontWeight: 700,
              background: "linear-gradient(90deg, #000080, #1084d0)",
            }}
          >
            <span>About Me</span>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 40,
                height: 34,
                background: "#c0c0c0",
                color: "#000000",
                fontSize: 24,
                ...raised,
              }}
            >
              <svg width="16" height="14" viewBox="0 0 8 7">
                <path d="M0 0h2v1h1v1h2V1h1V0h2v1H7v1H6v1H5v1h1v1h1v1h1v1H6V6H5V5H3v1H2v1H0V6h1V5h1V4h1V3H2V2H1V1H0z" fill="#000" />
              </svg>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              margin: "10px 4px 4px",
              padding: "48px 56px",
              background: "#ffffff",
              ...sunken,
            }}
          >
            <div style={{ display: "flex", fontSize: 88, fontWeight: 700, color: "#000000", lineHeight: 1 }}>
              {SITE_NAME}
            </div>
            <div style={{ display: "flex", marginTop: 22, fontSize: 40, fontWeight: 700, color: "#000080" }}>
              {JOB_TITLE}
            </div>
            <div style={{ display: "flex", marginTop: 14, fontSize: 30, color: "#404040" }}>
              React · Next.js · TypeScript · AI integrations
            </div>
            <div style={{ display: "flex", marginTop: 40, gap: 16 }}>
              {["Projects", "Experience", "Contact"].map((label) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    padding: "10px 26px",
                    background: "#c0c0c0",
                    fontSize: 26,
                    color: "#000000",
                    ...raised,
                  }}
                >
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
