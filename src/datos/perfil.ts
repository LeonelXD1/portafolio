import type { Perfil } from "@/tipos/perfil";

/**
 * Datos reales del perfil profesional de Leonel Oña.
 */
export const perfilProfesional: Perfil = {
  nombre: "Leonel Oña",
  titular: "Estudiante de Ingeniería de Software",
  enfoque: "Arquitectura de Software",
  resumen:
    "Estudiante de octavo semestre de Ingeniería de Software en la Escuela Politécnica Nacional (EPN), enfocado en Arquitectura de Software, desarrollo de plataformas web, automatización de procesos y análisis de datos.",
  ubicacion: "Quito, Ecuador",
  educacion: [
    {
      institucion: "Escuela Politécnica Nacional (EPN)",
      carrera: "Ingeniería de Software",
      periodo: "Octavo semestre (en curso)",
      ubicacion: "Quito, Ecuador",
      detalle:
        "Formación sólida en arquitectura de software, diseño de sistemas, estructuras de datos, bases de datos relacionales e ingeniería web.",
    },
  ],
  experiencia: [
    {
      empresa: "SLB (Schlumberger)",
      rol: "Pasante de Sistemas",
      periodo: "6 meses",
      ubicacion: "Quito, Ecuador",
      resumen:
        "Participación en soluciones internas orientadas a la visualización de datos, automatización operativa y centralización de herramientas para el equipo.",
      logros: [
        "Desarrollo de dashboards y gráficos para el análisis y seguimiento de datos.",
        "Automatización de procesos internos para optimizar tiempos operativos y reducir trabajo manual.",
        "Creación de una plataforma web centralizada para facilitar el acceso del equipo a todos los dashboards.",
      ],
    },
  ],
  certificaciones: [
    {
      nombre: "AWS Certified Cloud Practitioner",
      emisor: "Amazon Web Services (AWS)",
      fecha: "Noviembre 2026",
      // TODO: Agregar el enlace de verificación en Credly cuando esté disponible.
    },
    {
      nombre: "AWS Certified AI Practitioner",
      emisor: "Amazon Web Services (AWS)",
      fecha: "Octubre 2026",
      // TODO: Agregar el enlace de verificación en Credly cuando esté disponible.
    },
  ],
  tecnologias: [
    {
      nombre: "Frontend y Web",
      descripcion:
        "Construcción de interfaces web accesibles, responsivas y mantenibles.",
      items: ["Next.js", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
    },
    {
      nombre: "Backend y Lenguajes",
      descripcion:
        "Desarrollo de lógica de negocio, APIs, automatización y fundamentos de programación.",
      items: ["Python", "Django", "Java", "C++ (básico)"],
    },
    {
      nombre: "Bases de Datos",
      descripcion:
        "Modelado relacional, consultas estructuradas y gestión de datos.",
      items: ["SQL", "MySQL"],
    },
    {
      nombre: "Herramientas y Nube",
      descripcion:
        "Control de versiones, colaboración en equipo y despliegue en la nube.",
      items: ["Git", "GitHub", "AWS", "Google Cloud"],
    },
  ],
  contacto: {
    github: "https://github.com/LeonelXD1",
    // TODO: Reemplazar con la URL real del perfil de LinkedIn de Leonel Oña.
    linkedin: "https://www.linkedin.com/in/leonel-ona-pendiente",
    // TODO: Reemplazar con el correo electrónico de contacto definitivo.
    correo: "contacto@leonelona.ejemplo",
    // TODO: Agregar el archivo PDF definitivo en public/cv-leonel-ona.pdf.
    rutaCv: "/cv-leonel-ona.pdf",
  },
};
