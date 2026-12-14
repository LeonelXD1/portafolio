import { perfilProfesional } from "@/datos/perfil";

/**
 * Pie de página minimalista con año dinámico, derechos reservados
 * y enlaces de contacto obtenidos desde los datos del perfil.
 */
export function PiePagina() {
  const anioActual = new Date().getFullYear();
  const { nombre, contacto } = perfilProfesional;

  const enlacesContacto = [
    {
      etiqueta: "GitHub",
      ruta: contacto.github,
      externo: true,
      descripcionAccesible: `Perfil de GitHub de ${nombre} (se abre en una pestaña nueva)`,
    },
    {
      etiqueta: "LinkedIn",
      ruta: contacto.linkedin,
      externo: true,
      descripcionAccesible: `Perfil de LinkedIn de ${nombre} (se abre en una pestaña nueva)`,
    },
    {
      etiqueta: "Correo",
      ruta: `mailto:${contacto.correo}`,
      externo: false,
      descripcionAccesible: `Enviar correo electrónico a ${nombre}`,
    },
  ] as const;

  return (
    <footer className="border-t border-borde bg-fondo">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-texto-secundario sm:flex-row">
        <p>
          © {anioActual} {nombre}. Todos los derechos reservados.
        </p>

        <nav aria-label="Enlaces externos y contacto">
          <ul className="flex items-center gap-6">
            {enlacesContacto.map((enlace) => (
              <li key={enlace.etiqueta}>
                <a
                  href={enlace.ruta}
                  aria-label={enlace.descripcionAccesible}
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
