import { Layers } from "lucide-react";
import { AnimacionEntrada } from "@/componentes/AnimacionEntrada";
import { perfilProfesional } from "@/datos/perfil";

/**
 * Sección de tecnologías agrupadas por categoría mediante etiquetas limpias.
 */
export function Tecnologias() {
  return (
    <section
      id="tecnologias"
      aria-labelledby="titulo-tecnologias"
      className="mx-auto max-w-5xl scroll-mt-20 px-6 py-20"
    >
      <div className="mb-10 space-y-2">
        <p className="font-mono text-xs uppercase tracking-wider text-acento">
          Stack técnico
        </p>
        <h2
          id="titulo-tecnologias"
          className="font-sans text-3xl font-bold tracking-tight text-texto sm:text-4xl"
        >
          Tecnologías
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {perfilProfesional.tecnologias.map((categoria, indice) => (
          <AnimacionEntrada
            key={categoria.nombre}
            retraso={indice * 0.06}
            claseAdicional="flex"
          >
            <article className="flex w-full flex-col justify-between rounded-3xl border border-borde bg-superficie p-7">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <Layers
                  className="h-4 w-4 shrink-0 text-acento"
                  aria-hidden="true"
                />
                <h3 className="font-sans text-lg font-semibold text-texto">
                  {categoria.nombre}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-texto-secundario">
                {categoria.descripcion}
              </p>
            </div>

            <ul
              aria-label={`Tecnologías de ${categoria.nombre}`}
              className="mt-6 flex flex-wrap gap-2"
            >
              {categoria.items.map((tecnologia) => (
                <li
                  key={tecnologia}
                  className="rounded-lg border border-borde bg-fondo px-3 py-1.5 font-mono text-sm text-texto"
                >
                  {tecnologia}
                </li>
              ))}
            </ul>
          </article>
          </AnimacionEntrada>
        ))}
      </div>
    </section>
  );
}
