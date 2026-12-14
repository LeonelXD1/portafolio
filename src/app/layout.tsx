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
  title: "Portafolio | Desarrollador de Software",
  description:
    "Portafolio personal de desarrollo web, proyectos destacados y experiencia técnica.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${fuenteSans.variable} ${fuenteMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-fondo font-sans text-texto">
        <ProveedorTema>
          <BarraNavegacion />
          <main className="min-h-screen">{children}</main>
          <PiePagina />
        </ProveedorTema>
      </body>
    </html>
  );
}
