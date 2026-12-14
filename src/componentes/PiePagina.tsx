const enlacesContacto = [
  {
    etiqueta: "GitHub",
    ruta: "https://github.com/usuario-ejemplo",
    externo: true,
  },
  {
    etiqueta: "LinkedIn",
    ruta: "https://linkedin.com/in/usuario-ejemplo",
    externo: true,
  },
  {
    etiqueta: "Correo",
    ruta: "mailto:correo@ejemplo.com",
    externo: false,
  },
] as const;

/**
 * Pie de página minimalista con año dinámico, derechos reservados
 * y enlaces de contacto profesional.
 */
export function PiePagina() {
  const anioActual = new Date().getFullYear();

  return (
    <footer className="border-t border-borde bg-fondo">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-texto-secundario sm:flex-row">
        <p>© {anioActual} Leonel. Todos los derechos reservados.</p>

        <nav aria-label="Enlaces externos y contacto">
          <ul className="flex items-center gap-6">
            {enlacesContacto.map((enlace) => (
              <li key={enlace.etiqueta}>
                <a
                  href={enlace.ruta}
                  {...(enlace.externo
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="transition-colors hover:text-texto"
                >
                  {enlace.etiqueta}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
