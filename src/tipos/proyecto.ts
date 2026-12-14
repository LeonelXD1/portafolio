/**
 * Categorías disponibles para filtrar la vitrina de proyectos.
 */
export type CategoriaProyecto =
  | "Todos"
  | "Web"
  | "Datos y Dashboards"
  | "Backend / APIs"
  | "Móvil / Escritorio";

/**
 * Captura de pantalla asociada a la galería de un proyecto.
 */
export interface CapturaProyecto {
  url: string;
  alt: string;
  pieDeFoto: string;
}

/**
 * Detalle técnico y de arquitectura para la vista de caso de estudio.
 */
export interface CasoEstudio {
  problema: string;
  solucion: string;
  retosTecnicos: string[];
  impacto?: string;
}

/**
 * Estructura de un proyecto del portafolio, diseñada para escalar a Firestore.
 */
export interface Proyecto {
  id: string;
  titulo: string;
  subtitulo: string;
  resumen: string;
  categoria: Exclude<CategoriaProyecto, "Todos">;
  tecnologias: string[];
  tipoDispositivo: "navegador" | "movil";
  imagenPrincipal?: string;
  altImagenPrincipal: string;
  galeriaCapturas: CapturaProyecto[];
  urlDemo?: string;
  urlGithub?: string;
  esPrivado?: boolean;
  fecha: string;
  casoEstudio: CasoEstudio;
}
