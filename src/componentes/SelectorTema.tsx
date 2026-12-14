"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

/**
 * Botón minimalista para alternar entre modo claro y oscuro
 * evitando errores de hidratación mediante el estado `montado`.
 */
export function SelectorTema() {
  const [montado, setMontado] = useState(false);
  const { resolvedTheme: temaActual, setTheme: definirTema } = useTheme();

  useEffect(() => {
    const identificador = requestAnimationFrame(() => {
      setMontado(true);
    });
    return () => cancelAnimationFrame(identificador);
  }, []);

  if (!montado) {
    return (
      <button
        type="button"
        disabled
        aria-label="Cambiar tema de color"
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-borde bg-superficie text-texto-secundario"
      >
        <span className="h-4 w-4" aria-hidden="true" />
      </button>
    );
  }

  const esOscuro = temaActual === "dark";
  const etiquetaAccion = esOscuro
    ? "Cambiar a modo claro"
    : "Cambiar a modo oscuro";

  const alternarTema = () => {
    definirTema(esOscuro ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={alternarTema}
      aria-label={etiquetaAccion}
      title={etiquetaAccion}
      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-borde bg-superficie text-texto-secundario transition-colors hover:border-acento hover:text-texto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acento"
    >
      {esOscuro ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
