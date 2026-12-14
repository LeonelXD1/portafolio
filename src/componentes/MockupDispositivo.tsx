import Image from "next/image";

interface PropiedadesMockupDispositivo {
  imagen?: string;
  alt: string;
  titulo: string;
  tipoDispositivo: "navegador" | "movil";
}

/**
 * Marco reutilizable de navegador o dispositivo móvil para presentar
 * capturas reales o vistas previas estilizadas cuando aún no hay imagen.
 */
export function MockupDispositivo({
  imagen,
  alt,
  titulo,
  tipoDispositivo,
}: PropiedadesMockupDispositivo) {
  const esMovil = tipoDispositivo === "movil";

  const contenidoPantalla = imagen ? (
    <div className="relative h-full w-full">
      <Image
        src={imagen}
        alt={alt}
        fill
        unoptimized={imagen.startsWith("http")}
        sizes={
          esMovil
            ? "(max-width: 768px) 80vw, 280px"
            : "(max-width: 768px) 100vw, 640px"
        }
        className="object-cover object-top"
      />
    </div>
  ) : (
    <div
      role="img"
      aria-label={alt}
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-acento/15 via-superficie to-acento/5 p-6 text-center dark:from-acento/20 dark:via-superficie dark:to-acento/10"
    >
      {/* Patrón sutil de cuadrícula decorativo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 bg-[linear-gradient(to_right,var(--borde)_1px,transparent_1px),linear-gradient(to_bottom,var(--borde)_1px,transparent_1px)] bg-[size:24px_24px]"
      />

      <div
        aria-hidden="true"
        className="relative z-10 flex max-w-xs flex-col items-center gap-2.5 rounded-2xl border border-borde bg-superficie/90 px-4 py-3 shadow-sm backdrop-blur-sm"
      >
        <span className="font-mono text-[11px] uppercase tracking-wider text-acento">
          {esMovil ? "Vista móvil" : "Vista web"}
        </span>
        <p className="line-clamp-2 font-sans text-sm font-semibold text-texto">
          {titulo}
        </p>
      </div>
    </div>
  );

  if (esMovil) {
    return (
      <div className="mx-auto w-full max-w-[260px] rounded-[2rem] border-2 border-borde bg-superficie p-2.5 shadow-sm">
        <div
          aria-hidden="true"
          className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-borde"
        />
        <div className="aspect-[9/16] w-full overflow-hidden rounded-[1.4rem] border border-borde bg-fondo">
          {contenidoPantalla}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-borde bg-superficie shadow-sm">
      <div
        aria-hidden="true"
        className="flex items-center justify-between border-b border-borde bg-fondo/80 px-4 py-2.5"
      >
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-borde" />
          <span className="h-2.5 w-2.5 rounded-full bg-borde" />
          <span className="h-2.5 w-2.5 rounded-full bg-borde" />
        </div>
        <span className="max-w-[60%] truncate rounded-md border border-borde bg-superficie px-2.5 py-0.5 font-mono text-[10px] text-texto-secundario">
          {titulo}
        </span>
        <span className="w-8" />
      </div>

      <div className="aspect-video w-full bg-fondo">{contenidoPantalla}</div>
    </div>
  );
}
