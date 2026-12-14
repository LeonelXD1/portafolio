import {
  Award,
  Briefcase,
  CheckCircle2,
  Compass,
  ExternalLink,
  GraduationCap,
} from "lucide-react";
import { AnimacionEntrada } from "@/componentes/AnimacionEntrada";
import { perfilProfesional } from "@/datos/perfil";

/**
 * Sección "Sobre mí" en formato Bento Grid con experiencia profesional
 * y formación académica consumidas desde los datos del perfil.
 */
export function SobreMi() {
  return (
    <section
      id="sobre-mi"
      aria-labelledby="titulo-sobre-mi"
      className="mx-auto max-w-5xl scroll-mt-20 px-6 py-20"
    >
      <div className="mb-10 space-y-2">
        <p className="font-mono text-xs uppercase tracking-wider text-acento">
          Trayectoria y formación
        </p>
        <h2
          id="titulo-sobre-mi"
          className="font-sans text-3xl font-bold tracking-tight text-texto sm:text-4xl"
        >
          Sobre mí
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {perfilProfesional.experiencia.map((item) => (
          <AnimacionEntrada
            key={`${item.empresa}-${item.rol}`}
            claseAdicional="flex lg:col-span-7"
          >
            <article className="flex w-full flex-col justify-between rounded-3xl border border-borde bg-superficie p-8">
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-borde bg-fondo text-acento">
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-sans text-xl font-semibold text-texto">
                      {item.empresa}
                    </h3>
                    <p className="text-sm font-medium text-texto-secundario">
                      {item.rol}
                    </p>
                  </div>
                </div>

                <span className="rounded-full border border-borde bg-fondo px-3 py-1 font-mono text-xs text-texto-secundario">
                  {item.periodo} · {item.ubicacion}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-texto-secundario sm:text-base">
                {item.resumen}
              </p>

              <ul className="space-y-3 pt-1">
                {item.logros.map((logro) => (
                  <li
                    key={logro}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-texto"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-acento"
                      aria-hidden="true"
                    />
                    <span>{logro}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
          </AnimacionEntrada>
        ))}

        <AnimacionEntrada
          retraso={0.08}
          claseAdicional="flex flex-col gap-6 lg:col-span-5"
        >
          {perfilProfesional.educacion.map((item) => (
            <article
              key={`${item.institucion}-${item.carrera}`}
              className="flex flex-1 flex-col justify-between rounded-3xl border border-borde bg-superficie p-8"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-borde bg-fondo text-acento">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-sans text-lg font-semibold text-texto">
                      {item.institucion}
                    </h3>
                    <p className="text-sm text-texto-secundario">
                      {item.ubicacion}
                    </p>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="font-sans text-base font-medium text-texto">
                    {item.carrera}
                  </p>
                  <p className="font-mono text-xs text-acento">
                    {item.periodo}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-texto-secundario">
                  {item.detalle}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2.5 border-t border-borde pt-4 text-sm text-texto-secundario">
                <Compass
                  className="h-4 w-4 shrink-0 text-acento"
                  aria-hidden="true"
                />
                <span>
                  Enfoque:{" "}
                  <strong className="font-medium text-texto">
                    {perfilProfesional.enfoque}
                  </strong>
                </span>
              </div>
            </article>
          ))}
        </AnimacionEntrada>

        <AnimacionEntrada retraso={0.14} claseAdicional="lg:col-span-12">
          <article className="rounded-3xl border border-borde bg-superficie p-8">
          <div className="mb-6 flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-borde bg-fondo text-acento">
              <Award className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-sans text-xl font-semibold text-texto">
                Certificaciones
              </h3>
              <p className="text-sm text-texto-secundario">
                Credenciales oficiales en nube e inteligencia artificial
              </p>
            </div>
          </div>

          <ul
            aria-label="Lista de certificaciones oficiales"
            className="grid grid-cols-1 gap-4 md:grid-cols-2"
          >
            {perfilProfesional.certificaciones.map((certificacion) => (
              <li
                key={certificacion.nombre}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-borde bg-fondo p-5 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <p className="font-sans text-base font-semibold text-texto">
                    {certificacion.nombre}
                  </p>
                  <p className="text-sm text-texto-secundario">
                    {certificacion.emisor}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <span className="rounded-full border border-borde bg-superficie px-3 py-1 font-mono text-xs text-acento">
                    {certificacion.fecha}
                  </span>

                  {certificacion.urlCredencial && (
                    <a
                      href={certificacion.urlCredencial}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verificar credencial ${certificacion.nombre} (se abre en una pestaña nueva)`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-borde bg-superficie text-texto-secundario transition-colors hover:border-acento hover:text-texto"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </article>
        </AnimacionEntrada>
      </div>
    </section>
  );
}
