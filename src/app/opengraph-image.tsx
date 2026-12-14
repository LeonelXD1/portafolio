import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt =
  "Leonel Oña — Ingeniería de Software y Arquitectura de Software";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const etiquetasDestacadas = [
  "EPN",
  "Ex-pasante SLB",
  "AWS Cloud & AI Practitioner",
];

/**
 * Genera de forma estática la imagen Open Graph para compartir el portafolio.
 */
export default function ImagenOpenGraph() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090b",
          color: "#fafafa",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Resplandor sutil en acento índigo */}
        <div
          style={{
            position: "absolute",
            top: "-140px",
            right: "-120px",
            width: "560px",
            height: "560px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(99, 102, 241, 0.28) 0%, rgba(9, 9, 11, 0) 70%)",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "9999px",
              backgroundColor: "#6366f1",
            }}
          />
          <span
            style={{
              fontSize: "22px",
              color: "#a1a1aa",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            Portafolio Profesional
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#fafafa",
            }}
          >
            Leonel Oña
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 500,
              color: "#a1a1aa",
              lineHeight: 1.3,
            }}
          >
            Ingeniería de Software · Arquitectura de Software
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          {etiquetasDestacadas.map((etiqueta) => (
            <div
              key={etiqueta}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "12px 22px",
                borderRadius: "9999px",
                border: "1px solid #27272a",
                backgroundColor: "#111114",
                color: "#fafafa",
                fontSize: "22px",
                fontWeight: 500,
              }}
            >
              {etiqueta}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
