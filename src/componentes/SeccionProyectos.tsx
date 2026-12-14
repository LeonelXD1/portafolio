"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Eye,
  Lock,
} from "lucide-react";
import { useState } from "react";
import { MockupDispositivo } from "@/componentes/MockupDispositivo";
import { ModalCasoEstudio } from "@/componentes/ModalCasoEstudio";
import { proyectos } from "@/datos/proyectos";
import type { CategoriaProyecto, Proyecto } from "@/tipos/proyecto";

const categoriasFiltro: CategoriaProyecto[] = [
  "Todos",
  "Web",
  "Datos y Dashboards",
  "Backend / APIs",
  "Móvil / Escritorio",
];

/**
 * Vitrina interactiva de proyectos con filtrado por categoría,
 * carrusel navegable por teclado y modal de caso de estudio.
 */
export function SeccionProyectos() {
  const [categoriaActiva, setCategoriaActiva] =
    useState<CategoriaProyecto>("Todos");
  const [indiceActivo, setIndiceActivo] = useState(0);
  const [proyectoModal, setProyectoModal] = useState<Proyecto | null>(null);

  const proyectosFiltrados =
    categoriaActiva === "Todos"
      ? proyectos
      : proyectos.filter((proyecto) => proyecto.categoria === categoriaActiva);

  const totalProyectos = proyectosFiltrados.length;
  const indiceSeguro =
    totalProyectos > 0 && indiceActivo < totalProyectos ? indiceActivo : 0;
  const proyectoActivo =
    totalProyectos > 0 ? proyectosFiltrados[indiceSeguro] : null;

  const seleccionarCategoria = (categoria: CategoriaProyecto) => {
    setCategoriaActiva(categoria);
    setIndiceActivo(0);
  };

  const irAlAnterior = () => {
    if (totalProyectos <= 1) return;
    setIndiceActivo((indice) =>
      indice === 0 ? totalProyectos - 1 : indice - 1,
    );
  };

  const irAlSiguiente = () => {
    if (totalProyectos <= 1) return;
    setIndiceActivo((indice) =>
      indice === totalProyectos - 1 ? 0 : indice + 1,
    );
  };

  const manejarTeclasCarrusel = (evento: React.KeyboardEvent<HTMLElement>) => {
    if (evento.key === "ArrowLeft") {
      evento.preventDefault();
      irAlAnterior();
    } else if (evento.key === "ArrowRight") {
      evento.preventDefault();
      irAlSiguiente();
    }
  };

  return (
    <section
      id="proyectos"
      aria-labelledby="titulo-proyectos"
      className="mx-auto max-w-5xl scroll-mt-20 px-6 py-20"
    >
      <div className="mb-8 space-y-2">
        <p className="font-mono text-xs uppercase tracking-wider text-acento">
          Vitrina de ingeniería
        </p>
        <h2
          id="titulo-proyectos"
          className="font-sans text-3xl font-bold tracking-tight text-texto sm:text-4xl"
        >
          Proyectos destacados
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-texto-secundario sm:text-base">
          Selección de soluciones desarrolladas y casos de arquitectura técnica.
          Filtra por área o explora cada caso de estudio en detalle.
        </p>
      </div>

      <div
        role="group"
        aria-label="Filtrar proyectos por categoría"
        className="mb-8 flex flex-wrap gap-2"
      >
        {categoriasFiltro.map((categoria) => {
          const estaActiva = categoriaActiva === categoria;
          return (
            <button
              key={categoria}
              type="button"
              aria-pressed={estaActiva}
              onClick={() => seleccionarCategoria(categoria)}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                estaActiva
                  ? "border-acento bg-acento text-white dark:bg-indigo-600"
                  : "border-borde bg-superficie text-texto-secundario hover:border-acento hover:text-texto"
              }`}
            >
              {categoria}
            </button>
          );
        })}
      </div>

      {/* Región de estado accesible para anunciar cambios de proyecto activo */}
      <div role="status" aria-live="polite" className="sr-only">
        {proyectoActivo
          ? `Mostrando proyecto ${indiceSeguro + 1} de ${totalProyectos}: ${proyectoActivo.titulo}.`
          : `No hay proyectos disponibles en la categoría ${categoriaActiva}.`}
      </div>

      {proyectoActivo ? (
        <div className="space-y-6">
          <article className="relative overflow-hidden rounded-3xl border border-borde bg-superficie p-6 sm:p-8 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={proyectoActivo.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
              >
              <div className="relative lg:col-span-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-3xl bg-acento/15 blur-3xl dark:bg-acento/20"
                />
                <div className="relative z-10">
                  <MockupDispositivo
                    imagen={proyectoActivo.imagenPrincipal}
                    alt={proyectoActivo.altImagenPrincipal}
                    titulo={proyectoActivo.titulo}
                    tipoDispositivo={proyectoActivo.tipoDispositivo}
                  />
                </div>
              </div>

              <div className="flex flex-col items-start gap-4 lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-borde bg-fondo px-3 py-1 font-mono text-xs text-acento">
                    {proyectoActivo.categoria}
                  </span>
                  <span className="font-mono text-xs text-texto-secundario">
                    {proyectoActivo.fecha}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-sans text-2xl font-bold tracking-tight text-texto">
                    {proyectoActivo.titulo}
                  </h3>
                  <p className="text-sm font-medium text-texto-secundario">
                    {proyectoActivo.subtitulo}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-texto-secundario sm:text-base">
                  {proyectoActivo.resumen}
                </p>

                <ul
                  aria-label={`Tecnologías de ${proyectoActivo.titulo}`}
                  className="flex flex-wrap gap-2"
                >
                  {proyectoActivo.tecnologias.map((tecnologia) => (
                    <li
                      key={tecnologia}
                      className="rounded-lg border border-borde bg-fondo px-2.5 py-1 font-mono text-xs text-texto"
                    >
                      {tecnologia}
                    </li>
                  ))}
                </ul>

                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setProyectoModal(proyectoActivo)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-acento px-5 py-2.5 text-sm font-medium text-white transition-colors hover:opacity-90 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>Ver caso de estudio</span>
                  </button>

                  {proyectoActivo.urlDemo && (
                    <a
                      href={proyectoActivo.urlDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ver demo de ${proyectoActivo.titulo} (se abre en una pestaña nueva)`}
                      className="inline-flex items-center gap-2 rounded-full border border-borde bg-fondo px-4 py-2.5 text-sm font-medium text-texto transition-colors hover:border-acento hover:text-acento"
                    >
                      <span>Ver Demo</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}

                  {proyectoActivo.urlGithub && (
                    <a
                      href={proyectoActivo.urlGithub}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ver repositorio en GitHub de ${proyectoActivo.titulo} (se abre en una pestaña nueva)`}
                      className="inline-flex items-center gap-2 rounded-full border border-borde bg-fondo px-4 py-2.5 text-sm font-medium text-texto transition-colors hover:border-acento hover:text-acento"
                    >
                      <Code2 className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}

                  {proyectoActivo.esPrivado &&
                    !proyectoActivo.urlDemo &&
                    !proyectoActivo.urlGithub && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-borde bg-fondo px-3.5 py-2 font-mono text-xs text-texto-secundario">
                        <Lock
                          className="h-3.5 w-3.5 text-acento"
                          aria-hidden="true"
                        />
                        <span>Código privado</span>
                      </span>
                    )}
                </div>
              </div>
              </motion.div>
            </AnimatePresence>
          </article>

          <div
            aria-label="Carrusel de proyectos"
            onKeyDown={manejarTeclasCarrusel}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs text-texto-secundario">
                Explorar catálogo ({totalProyectos}{" "}
                {totalProyectos === 1 ? "proyecto" : "proyectos"})
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={irAlAnterior}
                  disabled={totalProyectos <= 1}
                  aria-label="Proyecto anterior"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-borde bg-superficie text-texto transition-colors hover:border-acento hover:text-acento disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>

                <span className="min-w-12 text-center font-mono text-xs text-texto-secundario">
                  {indiceSeguro + 1} / {totalProyectos}
                </span>

                <button
                  type="button"
                  onClick={irAlSiguiente}
                  disabled={totalProyectos <= 1}
                  aria-label="Proyecto siguiente"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-borde bg-superficie text-texto transition-colors hover:border-acento hover:text-acento disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
              {proyectosFiltrados.map((proyecto, indice) => {
                const esActivo = indice === indiceSeguro;
                return (
                  <button
                    key={proyecto.id}
                    type="button"
                    aria-current={esActivo ? "true" : undefined}
                    onClick={() => setIndiceActivo(indice)}
                    className={`flex min-w-[240px] max-w-[280px] shrink-0 snap-start cursor-pointer flex-col items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-colors sm:min-w-[260px] ${
                      esActivo
                        ? "border-acento bg-superficie shadow-sm"
                        : "border-borde bg-superficie/60 hover:border-acento/60 hover:bg-superficie"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-acento">
                        {proyecto.categoria}
                      </span>
                      <span className="font-mono text-[11px] text-texto-secundario">
                        0{indice + 1}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <p className="line-clamp-2 font-sans text-sm font-semibold text-texto">
                        {proyecto.titulo}
                      </p>
                      <p className="line-clamp-1 text-xs text-texto-secundario">
                        {proyecto.subtitulo}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-borde bg-superficie/60 p-8 text-center">
          <p className="font-sans text-base font-medium text-texto">
            Aún no hay proyectos registrados en &ldquo;{categoriaActiva}&rdquo;.
          </p>
          <p className="mt-1 text-sm text-texto-secundario">
            Puedes volver al catálogo completo para explorar los demás proyectos.
          </p>
          <button
            type="button"
            onClick={() => seleccionarCategoria("Todos")}
            className="mt-5 inline-flex cursor-pointer items-center rounded-full bg-acento px-5 py-2 text-sm font-medium text-white transition-colors hover:opacity-90 dark:bg-indigo-600 dark:hover:bg-indigo-500"
          >
            Ver todos los proyectos
          </button>
        </div>
      )}

      <ModalCasoEstudio
        proyecto={proyectoModal}
        alCerrar={() => setProyectoModal(null)}
      />
    </section>
  );
}
