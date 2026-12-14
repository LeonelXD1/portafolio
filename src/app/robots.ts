import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// TODO: Actualizar la URL de respaldo con el dominio final tras el despliegue.
const urlSitio =
  process.env.NEXT_PUBLIC_SITE_URL || "https://portafolio-leonel.web.app";

/**
 * Genera las directivas estáticas de rastreo para motores de búsqueda.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${urlSitio}/sitemap.xml`,
  };
}
