import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// TODO: Actualizar la URL de respaldo con el dominio final tras el despliegue.
const urlSitio =
  process.env.NEXT_PUBLIC_SITE_URL || "https://portafolio-leonel.web.app";

/**
 * Genera el mapa del sitio estático para indexación en buscadores.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: urlSitio,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
