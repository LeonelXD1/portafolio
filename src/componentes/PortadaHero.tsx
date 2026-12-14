import { ArrowDownRight, Mail } from "lucide-react";
import { AnimacionEntrada } from "@/componentes/AnimacionEntrada";
import { perfilProfesional } from "@/datos/perfil";

/**
 * Portada principal del portafolio con jerarquía tipográfica,
 * enfoque profesional y accesos directos a proyectos y contacto.
 */
export function PortadaHero() {
  const educacionPrincipal = perfilProfesional.educacion[0];

  return (
    <section
      id="inicio"
      aria-labelledby="titulo-portada"
      className="mx-auto max-w-5xl px-6 py-24 md:py-32"
    >
      <div className="flex flex-col items-start gap-6">
        <AnimacionEntrada retraso={0}>
          <p className="inline-flex items-center rounded-full border border-borde bg-superficie px-3.5 py-1.5 font-mono text-xs text-texto-secundario">
            <span>{perfilProfesional.ubicacion}</span>
            {educacionPrincipal && (
              <>
                <span className="mx-2 text-acento" aria-hidden="true">
                  ·
                </span>
                <span>{educacionPrincipal.periodo}</span>
              </>
            )}
          </p>
        </AnimacionEntrada>

        <AnimacionEntrada retraso={0.08} claseAdicional="space-y-4">
          <h1
            id="titulo-portada"
            className="font-sans text-4xl font-bold tracking-tight text-texto sm:text-5xl md:text-6xl"
          >
            {perfilProfesional.nombre}
          </h1>

          <p className="max-w-2xl font-sans text-xl font-medium text-texto sm:text-2xl">
            {perfilProfesional.titular} con enfoque en{" "}
            <span className="text-acento">{perfilProfesional.enfoque}</span>.
          </p>
        </AnimacionEntrada>

        <AnimacionEntrada retraso={0.16}>
          <p className="max-w-2xl text-base leading-relaxed text-texto-secundario sm:text-lg">
            {perfilProfesional.resumen}
          </p>
        </AnimacionEntrada>

        <AnimacionEntrada
          retraso={0.24}
          claseAdicional="mt-2 flex flex-wrap items-center gap-4"
        >
          <a
            href="#proyectos"
            className="inline-flex items-center gap-2 rounded-full bg-acento px-6 py-3 text-sm font-medium text-white transition-colors hover:opacity-90 dark:bg-indigo-600 dark:hover:bg-indigo-500"
          >
            <span>Ver proyectos</span>
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#contacto"
            className="inline-flex items-center gap-2 rounded-full border border-borde bg-superficie px-6 py-3 text-sm font-medium text-texto transition-colors hover:border-acento hover:text-acento"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Contactar</span>
          </a>
        </AnimacionEntrada>
      </div>
    </section>
  );
}
