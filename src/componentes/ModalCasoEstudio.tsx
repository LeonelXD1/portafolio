"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Lock,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { MockupDispositivo } from "@/componentes/MockupDispositivo";
import type { Proyecto } from "@/tipos/proyecto";

interface PropiedadesModalCasoEstudio {
  proyecto: Proyecto | null;
  alCerrar: () => void;
}

interface PropiedadesContenidoModal {
  proyecto: Proyecto;
  alCerrar: () => void;
}

/**
 * Contenido interno del modal de caso de estudio; se monta por proyecto
 * para reiniciar el carrusel y restaurar el foco al cerrarse.
 */
function ContenidoModalCasoEstudio({
  proyecto,
  alCerrar,
}: PropiedadesContenidoModal) {
  const [indiceCaptura, setIndiceCaptura] = useState(0);
  const contenedorModalRef = useRef<HTMLDivElement>(null);
  const botonCerrarRef = useRef<HTMLButtonElement>(null);

  const capturas = proyecto.galeriaCapturas;
  const totalCapturas = capturas.length;
  const capturaActual = totalCapturas > 0 ? capturas[indiceCaptura] : null;

  const irACapturaAnterior = useCallback(() => {
    if (totalCapturas <= 1) return;
    setIndiceCaptura((indice) =>
      indice === 0 ? totalCapturas - 1 : indice - 1,
    );
  }, [totalCapturas]);

  const irACapturaSiguiente = useCallback(() => {
    if (totalCapturas <= 1) return;
    setIndiceCaptura((indice) =>
      indice === totalCapturas - 1 ? 0 : indice + 1,
    );
  }, [totalCapturas]);

  useEffect(() => {
    const elementoPrevio = document.activeElement as HTMLElement | null;
    const desbordamientoPrevio = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    botonCerrarRef.current?.focus();

    const manejarTeclado = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        evento.preventDefault();
        alCerrar();
        return;
      }

      if (evento.key === "ArrowLeft" && totalCapturas > 1) {
        evento.preventDefault();
        irACapturaAnterior();
        return;
      }

      if (evento.key === "ArrowRight" && totalCapturas > 1) {
        evento.preventDefault();
        irACapturaSiguiente();
        return;
      }

      if (evento.key === "Tab" && contenedorModalRef.current) {
        const enfocables = contenedorModalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        );

        if (enfocables.length === 0) return;

        const primero = enfocables[0];
        const ultimo = enfocables[enfocables.length - 1];

        if (evento.shiftKey && document.activeElement === primero) {
          evento.preventDefault();
          ultimo.focus();
        } else if (!evento.shiftKey && document.activeElement === ultimo) {
          evento.preventDefault();
          primero.focus();
        }
      }
    };

    window.addEventListener("keydown", manejarTeclado);

    return () => {
      window.removeEventListener("keydown", manejarTeclado);
      document.body.style.overflow = desbordamientoPrevio;
      elementoPrevio?.focus();
    };
  }, [alCerrar, irACapturaAnterior, irACapturaSiguiente, totalCapturas]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm sm:p-6"
      onClick={(evento) => {
        if (evento.target === evento.currentTarget) {
          alCerrar();
        }
      }}
    >
      <motion.div
        ref={contenedorModalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-modal-caso-estudio"
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-borde bg-superficie p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-borde pb-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-borde bg-fondo px-3 py-1 font-mono text-xs text-acento">
                {proyecto.categoria}
              </span>
              <span className="font-mono text-xs text-texto-secundario">
                {proyecto.fecha}
              </span>
              {proyecto.esPrivado && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-borde bg-fondo px-3 py-1 font-mono text-xs text-texto-secundario">
                  <Lock className="h-3 w-3 text-acento" aria-hidden="true" />
                  <span>Proyecto corporativo · Código privado</span>
                </span>
              )}
            </div>

            <h2
              id="titulo-modal-caso-estudio"
              className="font-sans text-2xl font-bold tracking-tight text-texto sm:text-3xl"
            >
              {proyecto.titulo}
            </h2>
            <p className="text-sm font-medium text-texto-secundario">
              {proyecto.subtitulo}
            </p>
          </div>

          <button
            ref={botonCerrarRef}
            type="button"
            onClick={alCerrar}
            aria-label="Cerrar caso de estudio"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-borde bg-fondo text-texto-secundario transition-colors hover:border-acento hover:text-texto"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-8">
          <div className="space-y-3">
            {capturaActual ? (
              <>
                <MockupDispositivo
                  imagen={capturaActual.url}
                  alt={capturaActual.alt}
                  titulo={capturaActual.pieDeFoto || proyecto.titulo}
                  tipoDispositivo={proyecto.tipoDispositivo}
                />

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <p className="text-sm text-texto-secundario">
                    {capturaActual.pieDeFoto}
                  </p>

                  {totalCapturas > 1 && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={irACapturaAnterior}
                        aria-label="Captura anterior"
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-borde bg-fondo text-texto transition-colors hover:border-acento hover:text-acento"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span
                        aria-live="polite"
                        className="min-w-12 text-center font-mono text-xs text-texto-secundario"
                      >
                        {indiceCaptura + 1} / {totalCapturas}
                      </span>
                      <button
                        type="button"
                        onClick={irACapturaSiguiente}
                        aria-label="Siguiente captura"
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-borde bg-fondo text-texto transition-colors hover:border-acento hover:text-acento"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <MockupDispositivo
                imagen={proyecto.imagenPrincipal}
                alt={proyecto.altImagenPrincipal}
                titulo={proyecto.titulo}
                tipoDispositivo={proyecto.tipoDispositivo}
              />
            )}
          </div>

          <ul
            aria-label="Tecnologías utilizadas en el proyecto"
            className="flex flex-wrap gap-2"
          >
            {proyecto.tecnologias.map((tecnologia) => (
              <li
                key={tecnologia}
                className="rounded-lg border border-borde bg-fondo px-3 py-1 font-mono text-xs text-texto"
              >
                {tecnologia}
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <section
              aria-labelledby="caso-problema"
              className="rounded-2xl border border-borde bg-fondo p-5"
            >
              <h3
                id="caso-problema"
                className="font-sans text-base font-semibold text-texto"
              >
                Problema
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-texto-secundario">
                {proyecto.casoEstudio.problema}
              </p>
            </section>

            <section
              aria-labelledby="caso-solucion"
              className="rounded-2xl border border-borde bg-fondo p-5"
            >
              <h3
                id="caso-solucion"
                className="font-sans text-base font-semibold text-texto"
              >
                Solución
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-texto-secundario">
                {proyecto.casoEstudio.solucion}
              </p>
            </section>
          </div>

          <section
            aria-labelledby="caso-retos"
            className="rounded-2xl border border-borde bg-fondo p-5"
          >
            <h3
              id="caso-retos"
              className="font-sans text-base font-semibold text-texto"
            >
              Retos técnicos
            </h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-texto-secundario">
              {proyecto.casoEstudio.retosTecnicos.map((reto) => (
                <li key={reto}>{reto}</li>
              ))}
            </ul>
          </section>

          {proyecto.casoEstudio.impacto && (
            <section
              aria-labelledby="caso-impacto"
              className="rounded-2xl border border-acento/30 bg-acento/5 p-5"
            >
              <h3
                id="caso-impacto"
                className="font-sans text-base font-semibold text-texto"
              >
                Impacto
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-texto">
                {proyecto.casoEstudio.impacto}
              </p>
            </section>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-borde pt-5">
            <div className="flex flex-wrap items-center gap-3">
              {proyecto.urlDemo && (
                <a
                  href={proyecto.urlDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ver demo de ${proyecto.titulo} (se abre en una pestaña nueva)`}
                  className="inline-flex items-center gap-2 rounded-full bg-acento px-5 py-2.5 text-sm font-medium text-white transition-colors hover:opacity-90 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                >
                  <span>Ver Demo</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}

              {proyecto.urlGithub && (
                <a
                  href={proyecto.urlGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ver código en GitHub de ${proyecto.titulo} (se abre en una pestaña nueva)`}
                  className="inline-flex items-center gap-2 rounded-full border border-borde bg-fondo px-5 py-2.5 text-sm font-medium text-texto transition-colors hover:border-acento hover:text-acento"
                >
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  <span>Código en GitHub</span>
                </a>
              )}

              {proyecto.esPrivado && !proyecto.urlDemo && !proyecto.urlGithub && (
                <span className="inline-flex items-center gap-2 rounded-full border border-borde bg-fondo px-4 py-2 font-mono text-xs text-texto-secundario">
                  <Lock className="h-3.5 w-3.5 text-acento" aria-hidden="true" />
                  <span>Proyecto corporativo · Código privado</span>
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={alCerrar}
              className="inline-flex cursor-pointer items-center rounded-full border border-borde bg-fondo px-5 py-2.5 text-sm font-medium text-texto transition-colors hover:border-acento hover:text-acento"
            >
              Cerrar
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Diálogo modal accesible para explorar el caso de estudio completo de un proyecto.
 */
export function ModalCasoEstudio({
  proyecto,
  alCerrar,
}: PropiedadesModalCasoEstudio) {
  return (
    <AnimatePresence>
      {proyecto && (
        <ContenidoModalCasoEstudio
          key={proyecto.id}
          proyecto={proyecto}
          alCerrar={alCerrar}
        />
      )}
    </AnimatePresence>
  );
}
