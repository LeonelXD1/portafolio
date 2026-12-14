"use client";

import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";

interface PropiedadesProveedorTema {
  children: ReactNode;
}

/**
 * Envuelve la aplicación con el proveedor de temas de next-themes
 * usando clases CSS para alternar entre modo claro y oscuro.
 */
export function ProveedorTema({ children }: PropiedadesProveedorTema) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </ThemeProvider>
  );
}
