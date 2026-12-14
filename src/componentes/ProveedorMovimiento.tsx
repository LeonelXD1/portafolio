"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

interface PropiedadesProveedorMovimiento {
  children: ReactNode;
}

/**
 * Envuelve la aplicación con la configuración global de animaciones
 * respetando la preferencia de movimiento reducido del sistema.
 */
export function ProveedorMovimiento({
  children,
}: PropiedadesProveedorMovimiento) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
