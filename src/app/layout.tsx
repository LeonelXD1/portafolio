import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { BarraNavegacion } from "@/componentes/BarraNavegacion";
import { PiePagina } from "@/componentes/PiePagina";
import { ProveedorMovimiento } from "@/componentes/ProveedorMovimiento";
import { ProveedorTema } from "@/componentes/ProveedorTema";
import "./globals.css";

const fuenteSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const fuenteMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

// TODO: Actualizar la URL de respaldo con el dominio final tras el despliegue.
const urlSitio =
  process.env.NEXT_PUBLIC_SITE_URL || "https://portafolio-leonel.web.app";

const descripcionSitio =
  "Portafolio profesional de Leonel Oña, estudiante de Ingeniería de Software en la Escuela Politécnica Nacional (EPN) con enfoque en Arquitectura de Software, experiencia en SLB y certificaciones oficiales AWS.";

export const metadata: Metadata = {
  metadataBase: new URL(urlSitio),
  title: {
    default: "Leonel Oña | Ingeniería y Arquitectura de Software",
    template: "%s | Leonel Oña",
  },
  description: descripcionSitio,
  keywords: [
    "Leonel Oña",
    "Ingeniería de Software",
    "Arquitectura de Software",
    "EPN",
    "SLB",
    "AWS Certified Cloud Practitioner",
    "AWS Certified AI Practitioner",
    "Next.js",
    "Python",
    "Portafolio",
  ],
  authors: [{ name: "Leonel Oña" }],
  openGraph: {
    title: "Leonel Oña | Ingeniería y Arquitectura de Software",
    description: descripcionSitio,
    url: urlSitio,
    siteName: "Portafolio de Leonel Oña",
    locale: "es_EC",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Leonel Oña | Ingeniería y Arquitectura de Software",
    description: descripcionSitio,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${fuenteSans.variable} ${fuenteMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-fondo font-sans text-texto">
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-acento focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg"
        >
          Saltar al contenido principal
        </a>
        <ProveedorTema>
          <ProveedorMovimiento>
            <BarraNavegacion />
            <main id="contenido-principal" tabIndex={-1} className="min-h-screen outline-none">
              {children}
            </main>
            <PiePagina />
          </ProveedorMovimiento>
        </ProveedorTema>
      </body>
    </html>
  );
}
