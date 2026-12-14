import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

/**
 * Genera el favicon minimalista del portafolio con las iniciales LO.
 */
export default function IconoAplicacion() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#09090b",
          border: "1px solid #27272a",
          borderRadius: "8px",
          fontSize: "15px",
          fontWeight: 700,
          letterSpacing: "-0.04em",
          fontFamily: "sans-serif",
        }}
      >
        <span style={{ color: "#fafafa" }}>L</span>
        <span style={{ color: "#6366f1" }}>O</span>
      </div>
    ),
    {
      ...size,
    },
  );
}
