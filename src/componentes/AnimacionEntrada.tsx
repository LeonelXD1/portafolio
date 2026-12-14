"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface PropiedadesAnimacionEntrada {
  children: ReactNode;
  retraso?: number;
  claseAdicional?: string;
}

/**
 * Contenedor reutilizable para animar suavemente la entrada de elementos
 * al entrar en la zona visible sin afectar la accesibilidad.
 */
export function AnimacionEntrada({
  children,
  retraso = 0,
  claseAdicional,
}: PropiedadesAnimacionEntrada) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: retraso,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={claseAdicional}
    >
      {children}
    </motion.div>
  );
}
