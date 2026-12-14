import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { BarraNavegacion } from "@/componentes/BarraNavegacion";
import { PiePagina } from "@/componentes/PiePagina";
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

export const metadata: Metadata = {
  title: "Leonel Oña | Ingeniería y Arquitectura de Software",
  description:
    "Portafolio profesional de Leonel Oña, estudiante de Ingeniería de Software en la Escuela Politécnica Nacional (EPN) enfocado en Arquitectura de Software.",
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
          <BarraNavegacion />
          <main id="contenido-principal" tabIndex={-1} className="min-h-screen outline-none">
            {children}
          </main>
          <PiePagina />
        </ProveedorTema>
      </body>
    </html>
  );
}
