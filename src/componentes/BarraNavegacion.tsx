"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { SelectorTema } from "@/componentes/SelectorTema";

const enlacesNavegacion = [
  { ruta: "#proyectos", etiqueta: "Proyectos" },
  { ruta: "#sobre-mi", etiqueta: "Sobre mí" },
  { ruta: "#tecnologias", etiqueta: "Tecnologías" },
  { ruta: "#contacto", etiqueta: "Contacto" },
] as const;

/**
 * Barra de navegación superior fija con efecto translúcido,
 * enlaces de sección y menú adaptable para dispositivos móviles.
 */
export function BarraNavegacion() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const alternarMenu = () => {
    setMenuAbierto((abierto) => !abierto);
  };

  const cerrarMenu = () => {
    setMenuAbierto(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-borde bg-fondo/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link
          href="/"
          onClick={cerrarMenu}
          aria-label="Inicio — Leonel"
          className="inline-flex items-baseline gap-0.5 text-lg font-semibold tracking-tight text-texto transition-colors hover:text-acento"
        >
          <span>Leonel</span>
          <span className="font-mono text-acento" aria-hidden="true">
            .
          </span>
        </Link>

        <div className="flex items-center gap-4 md:gap-8">
          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-6 md:flex"
          >
            {enlacesNavegacion.map((enlace) => (
              <a
                key={enlace.ruta}
                href={enlace.ruta}
                className="text-sm font-medium text-texto-secundario transition-colors hover:text-texto"
              >
                {enlace.etiqueta}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <SelectorTema />

            <button
              type="button"
              onClick={alternarMenu}
              aria-expanded={menuAbierto}
              aria-controls="menu-navegacion-movil"
              aria-label={
                menuAbierto
                  ? "Cerrar menú de navegación"
                  : "Abrir menú de navegación"
              }
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-borde bg-superficie text-texto-secundario transition-colors hover:border-acento hover:text-texto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acento md:hidden"
            >
              {menuAbierto ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {menuAbierto && (
        <nav
          id="menu-navegacion-movil"
          aria-label="Navegación móvil"
          className="border-t border-borde bg-fondo/95 px-6 py-4 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-3">
            {enlacesNavegacion.map((enlace) => (
              <li key={enlace.ruta}>
                <a
                  href={enlace.ruta}
                  onClick={cerrarMenu}
                  className="block rounded-md py-1.5 text-sm font-medium text-texto-secundario transition-colors hover:text-texto"
                >
                  {enlace.etiqueta}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
