export default function PaginaInicio() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-24">
      <section className="flex flex-col items-start gap-6 py-12">
        <span className="inline-flex items-center rounded-full border border-borde bg-superficie px-3 py-1 font-mono text-xs text-acento">
          Etapa 2 · Sistema de diseño y fuentes
        </span>

        <h1 className="max-w-2xl font-sans text-4xl font-bold tracking-tight text-texto sm:text-5xl">
          Verificación visual de tipografía, paleta y barra de navegación
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-texto-secundario sm:text-lg">
          Esta vista temporal permite comprobar la fuente principal{" "}
          <strong className="font-semibold text-texto">Plus Jakarta Sans</strong>{" "}
          junto con la fuente monoespaciada{" "}
          <code className="rounded border border-borde bg-superficie px-1.5 py-0.5 font-mono text-sm text-texto">
            JetBrains Mono
          </code>
          , el contraste en modo claro y oscuro, y el efecto translúcido al
          desplazarse.
        </p>
      </section>

      <section
        id="proyectos"
        className="scroll-mt-24 rounded-2xl border border-borde bg-superficie p-8 shadow-sm"
      >
        <div className="flex flex-col items-start gap-4">
          <span className="font-mono text-xs uppercase tracking-wider text-texto-secundario">
            Tarjeta de prueba · Superficie y borde
          </span>

          <h2 className="font-sans text-2xl font-semibold text-texto">
            Componente con tokens del sistema de diseño
          </h2>

          <p className="max-w-xl text-sm leading-relaxed text-texto-secundario">
            Esta tarjeta utiliza los colores definidos para superficie, bordes y
            jerarquía tipográfica en ambos modos de tema.
          </p>

          <a
            href="#contacto"
            className="mt-2 inline-flex items-center justify-center rounded-lg bg-acento px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acento focus-visible:ring-offset-2"
          >
            Acción con acento índigo
          </a>
        </div>
      </section>

      <section
        id="sobre-mi"
        className="scroll-mt-24 rounded-2xl border border-borde bg-superficie/60 p-8 py-24"
      >
        <span className="font-mono text-xs text-acento">
          #sobre-mi · Zona de desplazamiento
        </span>
        <h2 className="mt-3 font-sans text-xl font-semibold text-texto">
          Área adicional para probar el desplazamiento
        </h2>
        <p className="mt-2 max-w-xl text-sm text-texto-secundario">
          Desplaza la página hacia abajo y hacia arriba para observar el desenfoque
          translúcido de la barra superior fija y alterna entre modo claro y
          oscuro desde el selector.
        </p>
      </section>

      <section
        id="tecnologias"
        className="scroll-mt-24 rounded-2xl border border-borde bg-superficie/60 p-8 py-24"
      >
        <span className="font-mono text-xs text-acento">
          #tecnologias · Verificación de enlaces
        </span>
        <p className="mt-3 text-sm text-texto-secundario">
          Sección temporal para validar el desplazamiento suave desde la barra
          de navegación.
        </p>
      </section>

      <section
        id="contacto"
        className="scroll-mt-24 rounded-2xl border border-borde bg-superficie/60 p-8 py-24"
      >
        <span className="font-mono text-xs text-acento">
          #contacto · Fin de página de prueba
        </span>
        <p className="mt-3 text-sm text-texto-secundario">
          Sección temporal previa al pie de página.
        </p>
      </section>
    </div>
  );
}
