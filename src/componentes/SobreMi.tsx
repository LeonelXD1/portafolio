import { Briefcase, CheckCircle2, Compass, GraduationCap } from "lucide-react";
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
          <article
            key={`${item.empresa}-${item.rol}`}
            className="flex flex-col justify-between rounded-3xl border border-borde bg-superficie p-8 lg:col-span-7"
          >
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
        ))}

        <div className="flex flex-col gap-6 lg:col-span-5">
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
        </div>
      </div>
    </section>
  );
}
