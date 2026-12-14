import { Contacto } from "@/componentes/Contacto";
import { PortadaHero } from "@/componentes/PortadaHero";
import { SobreMi } from "@/componentes/SobreMi";
import { Tecnologias } from "@/componentes/Tecnologias";

export default function PaginaInicio() {
  return (
    <>
      <PortadaHero />

      <section
        id="proyectos"
        aria-labelledby="titulo-proyectos"
        className="mx-auto max-w-5xl scroll-mt-20 px-6 py-20"
      >
        <div className="rounded-3xl border border-dashed border-borde bg-superficie/60 p-8 sm:p-10">
          <p className="font-mono text-xs uppercase tracking-wider text-acento">
            Próximamente · Etapa 4
          </p>
          <h2
            id="titulo-proyectos"
            className="mt-2 font-sans text-3xl font-bold tracking-tight text-texto sm:text-4xl"
          >
            Proyectos destacados
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-texto-secundario sm:text-base">
            En la Etapa 4 se incorporará aquí la galería de proyectos,
            arquitectura técnica y demostraciones en vivo.
          </p>
        </div>
      </section>

      <SobreMi />
      <Tecnologias />
      <Contacto />
    </>
  );
}
