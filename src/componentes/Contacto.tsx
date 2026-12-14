"use client";

import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  Mail,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AnimacionEntrada } from "@/componentes/AnimacionEntrada";
import { perfilProfesional } from "@/datos/perfil";

type EstadoCopiado = "inactivo" | "copiado" | "error";

/**
 * Sección de contacto con copia accesible al portapapeles
 * y enlaces externos verificados para redes y hoja de vida.
 */
export function Contacto() {
  const [estadoCopiado, setEstadoCopiado] = useState<EstadoCopiado>("inactivo");
  const temporizadorRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { contacto, nombre } = perfilProfesional;

  useEffect(() => {
    return () => {
      if (temporizadorRef.current) {
        clearTimeout(temporizadorRef.current);
      }
    };
  }, []);

  const copiarCorreo = async () => {
    if (temporizadorRef.current) {
      clearTimeout(temporizadorRef.current);
    }

    try {
      await navigator.clipboard.writeText(contacto.correo);
      setEstadoCopiado("copiado");
    } catch {
      setEstadoCopiado("error");
    }

    temporizadorRef.current = setTimeout(() => {
      setEstadoCopiado("inactivo");
    }, 3000);
  };

  const mensajeEstado =
    estadoCopiado === "copiado"
      ? `Correo ${contacto.correo} copiado al portapapeles.`
      : estadoCopiado === "error"
        ? "No se pudo copiar automáticamente. Usa el enlace de correo directo."
        : "";

  return (
    <section
      id="contacto"
      aria-labelledby="titulo-contacto"
      className="mx-auto max-w-5xl scroll-mt-20 px-6 py-20 pb-28"
    >
      <AnimacionEntrada>
        <div className="rounded-3xl border border-borde bg-superficie p-8 sm:p-10">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-wider text-acento">
            Contacto
          </p>
          <h2
            id="titulo-contacto"
            className="font-sans text-3xl font-bold tracking-tight text-texto sm:text-4xl"
          >
            Conversemos
          </h2>
          <p className="text-sm leading-relaxed text-texto-secundario sm:text-base">
            Disponible para colaborar en proyectos de desarrollo web,
            arquitectura de software y automatización de procesos.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-borde bg-fondo p-6">
            <div className="space-y-1">
              <h3 className="font-sans text-base font-semibold text-texto">
                Correo electrónico
              </h3>
              <p className="font-mono text-sm text-texto-secundario break-all">
                {contacto.correo}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copiarCorreo}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-acento px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90 dark:bg-indigo-600 dark:hover:bg-indigo-500"
              >
                {estadoCopiado === "copiado" ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {estadoCopiado === "copiado"
                    ? "Correo copiado"
                    : "Copiar correo"}
                </span>
              </button>

              <a
                href={`mailto:${contacto.correo}`}
                aria-label={`Enviar correo electrónico a ${nombre}`}
                className="inline-flex items-center gap-2 rounded-full border border-borde bg-superficie px-4 py-2 text-sm font-medium text-texto transition-colors hover:border-acento hover:text-acento"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Enviar mensaje</span>
              </a>
            </div>

            <span
              role="status"
              aria-live="polite"
              className="min-h-5 font-mono text-xs text-acento"
            >
              {mensajeEstado}
            </span>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-borde bg-fondo p-6">
            <div className="space-y-1">
              <h3 className="font-sans text-base font-semibold text-texto">
                Perfiles y hoja de vida
              </h3>
              <p className="text-sm text-texto-secundario">
                Enlaces directos a repositorios, red profesional y documento CV.
              </p>
            </div>

            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href={contacto.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Perfil de GitHub de ${nombre} (se abre en una pestaña nueva)`}
                  className="inline-flex w-full items-center justify-between rounded-xl border border-borde bg-superficie px-4 py-2.5 text-sm font-medium text-texto transition-colors hover:border-acento hover:text-acento"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>

              <li>
                <a
                  href={contacto.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Perfil de LinkedIn de ${nombre} (se abre en una pestaña nueva; enlace provisional)`}
                  className="inline-flex w-full items-center justify-between rounded-xl border border-borde bg-superficie px-4 py-2.5 text-sm font-medium text-texto transition-colors hover:border-acento hover:text-acento"
                >
                  <span>
                    LinkedIn{" "}
                    <span className="font-mono text-xs text-texto-secundario">
                      (enlace provisional)
                    </span>
                  </span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>

              <li>
                <a
                  href={contacto.rutaCv}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir o descargar CV de ${nombre} en PDF (se abre en una pestaña nueva; archivo pendiente de carga)`}
                  className="inline-flex w-full items-center justify-between rounded-xl border border-borde bg-superficie px-4 py-2.5 text-sm font-medium text-texto transition-colors hover:border-acento hover:text-acento"
                >
                  <span className="inline-flex items-center gap-2">
                    <FileText className="h-4 w-4 text-acento" aria-hidden="true" />
                    <span>
                      Descargar CV (PDF){" "}
                      <span className="font-mono text-xs text-texto-secundario">
                        (próximamente)
                      </span>
                    </span>
                  </span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
        </div>
      </AnimacionEntrada>
    </section>
  );
}
