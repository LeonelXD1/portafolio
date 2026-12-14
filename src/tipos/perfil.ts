/**
 * Información académica del perfil profesional.
 */
export interface Educacion {
  institucion: string;
  carrera: string;
  periodo: string;
  ubicacion: string;
  detalle: string;
}

/**
 * Registro de experiencia laboral o pasantía.
 */
export interface Experiencia {
  empresa: string;
  rol: string;
  periodo: string;
  ubicacion: string;
  resumen: string;
  logros: string[];
}

/**
 * Agrupación temática de tecnologías y herramientas.
 */
export interface CategoriaTecnologia {
  nombre: string;
  descripcion: string;
  items: string[];
}

/**
 * Certificación oficial o credencial técnica obtenida.
 */
export interface Certificacion {
  nombre: string;
  emisor: string;
  fecha: string;
  urlCredencial?: string;
}

/**
 * Enlaces y canales de contacto del perfil.
 */
export interface ContactoPerfil {
  github: string;
  linkedin: string;
  correo: string;
  rutaCv: string;
}

/**
 * Estructura completa del perfil profesional del portafolio.
 */
export interface Perfil {
  nombre: string;
  titular: string;
  enfoque: string;
  resumen: string;
  ubicacion: string;
  educacion: Educacion[];
  experiencia: Experiencia[];
  certificaciones: Certificacion[];
  tecnologias: CategoriaTecnologia[];
  contacto: ContactoPerfil;
}
