import { ImageResponse } from "next/og";

export const alt =
  "Davie Karanja — Software Engineer, ICT Professional and Founder of NetHub";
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
          alignItems: "center",
          background: "#f4f1eb",
          color: "#1f3a2e",
          display: "flex",
          height: "100%",
          justifyContent: "space-between",
          padding: "88px",
          width: "100%",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: "900px" }}>
          <div
            style={{
              color: "#793923",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.18em",
              marginBottom: 34,
              textTransform: "uppercase",
            }}
          >
            Software Engineer · ICT Professional · Founder
          </div>
          <div
            style={{
              fontFamily: "Georgia, serif",
              fontSize: 86,
              letterSpacing: "-0.055em",
              lineHeight: 1.04,
            }}
          >
            Davie Karanja
          </div>
          <div
            style={{
              color: "#716d65",
              fontSize: 30,
              lineHeight: 1.4,
              marginTop: 28,
            }}
          >
            Building technology that solves real problems.
          </div>
          <div
            style={{
              background: "#a34e35",
              height: 7,
              marginTop: 48,
              width: 120,
            }}
          />
          <div
            style={{
              color: "#716d65",
              fontSize: 19,
              letterSpacing: "0.12em",
              marginTop: 32,
            }}
          >
            DAVIE.NETHUB.CO.KE
          </div>
        </div>
        <div
          style={{
            alignItems: "center",
            border: "2px solid #a34e35",
            borderRadius: "50%",
            color: "#a34e35",
            display: "flex",
            fontSize: 40,
            height: 112,
            justifyContent: "center",
            width: 112,
          }}
        >
          DK
        </div>
      </div>
    ),
    size,
  );
}
