import type { Proyecto } from "@/tipos/proyecto";

/**
 * Catálogo inicial de proyectos del portafolio.
 * Estructura preparada para migrar o sincronizar con Firestore en etapas futuras.
 */
export const proyectos: Proyecto[] = [
  {
    id: "plataforma-dashboards-slb",
    titulo: "Plataforma Centralizada de Dashboards y Automatización",
    subtitulo: "SLB (Schlumberger) · Pasantía de Sistemas",
    resumen:
      "Portal web interno para unificar el acceso del equipo a múltiples tableros de control, acompañado de flujos automatizados de preparación y análisis de datos.",
    categoria: "Datos y Dashboards",
    tecnologias: ["Python", "SQL", "MySQL", "JavaScript", "HTML", "CSS"],
    tipoDispositivo: "navegador",
    altImagenPrincipal:
      "Vista previa de la plataforma web centralizada con tarjetas de acceso a dashboards operativos y gráficos de análisis en SLB",
    galeriaCapturas: [
      // TODO: Agregar capturas anonimizadas o diagramas representativos si se autoriza su publicación.
    ],
    esPrivado: true,
    fecha: "2026",
    casoEstudio: {
      problema:
        "Los reportes, hojas de cálculo y tableros de análisis se encontraban dispersos en distintas rutas, lo que dificultaba su consulta diaria y obligaba al equipo a ejecutar pasos manuales repetitivos para consolidar la información.",
      solucion:
        "Se diseñó e implementó una plataforma web centralizada con catálogo unificado de dashboards y gráficos interactivos, respaldada por scripts de automatización en Python y consultas SQL estructuradas sobre MySQL.",
      retosTecnicos: [
        "Estandarizar la estructura de consultas SQL y fuentes heterogéneas para alimentar métricas consistentes en cada dashboard.",
        "Automatizar la limpieza, transformación y actualización periódica de datos sin intervención manual del usuario.",
        "Organizar la interfaz web por áreas y flujos operativos para reducir el tiempo de búsqueda dentro del equipo.",
      ],
      impacto:
        "Acceso centralizado en un solo punto para todo el equipo, menor carga operativa por tareas repetitivas y mayor agilidad en el análisis diario de indicadores.",
    },
  },
  // TODO: Reemplazar este proyecto plantilla con un proyecto web real de Leonel Oña.
  {
    id: "arquitectura-web-nextjs",
    titulo: "Aplicación Web Modular con Arquitectura por Capas",
    subtitulo: "Plantilla editable · Proyecto Web",
    resumen:
      "Aplicación web desarrollada con enfoque en separación de responsabilidades, tipado estricto y componentes accesibles reutilizables.",
    categoria: "Web",
    tecnologias: ["Next.js", "TypeScript", "Tailwind CSS"],
    tipoDispositivo: "navegador",
    altImagenPrincipal:
      "Vista previa en navegador de la aplicación web modular construida con Next.js, TypeScript y Tailwind CSS",
    galeriaCapturas: [
      // TODO: Reemplazar con capturas reales del proyecto en public/proyectos/.
    ],
    // TODO: Actualizar urlDemo y urlGithub con los enlaces reales del repositorio y despliegue.
    urlGithub: "https://github.com/LeonelXD1",
    fecha: "2026",
    casoEstudio: {
      problema:
        "Las interfaces web suelen acoplar la lógica de presentación con las fuentes de datos, dificultando el mantenimiento y la evolución hacia servicios en la nube.",
      solucion:
        "Se estructuró una aplicación en Next.js con contratos de datos en TypeScript, capa de datos desacoplada y sistema de diseño consistente con soporte para modo claro y oscuro.",
      retosTecnicos: [
        "Definir modelos de datos tipados listos para intercambiar fuentes estáticas por colecciones remotas sin reescribir la UI.",
        "Garantizar navegación completa por teclado, contraste WCAG AA y renderizado sin errores de hidratación.",
      ],
      impacto:
        "Base mantenible y escalable preparada para incorporar nuevas vistas y datos dinámicos con mínimo acoplamiento.",
    },
  },
  // TODO: Reemplazar este proyecto plantilla con un proyecto backend o API real de Leonel Oña.
  {
    id: "servicio-api-django-mysql",
    titulo: "API REST para Gestión Operativa y Reportes",
    subtitulo: "Plantilla editable · Backend y Datos",
    resumen:
      "Servicio backend estructurado para exponer endpoints seguros, validar reglas de negocio y consultar información relacional en MySQL.",
    categoria: "Backend / APIs",
    tecnologias: ["Python", "Django", "MySQL", "SQL"],
    tipoDispositivo: "navegador",
    altImagenPrincipal:
      "Vista previa de la documentación y panel de monitoreo de la API REST desarrollada con Python, Django y MySQL",
    galeriaCapturas: [
      // TODO: Reemplazar con capturas reales de endpoints, arquitectura o panel administrativo.
    ],
    // TODO: Actualizar urlGithub con el enlace real del proyecto backend.
    urlGithub: "https://github.com/LeonelXD1",
    fecha: "2026",
    casoEstudio: {
      problema:
        "Los procesos administrativos requerían validaciones centralizadas, trazabilidad de registros y consultas eficientes sobre grandes volúmenes de datos relacionales.",
      solucion:
        "Se construyó una API modular con Django respaldada por un esquema normalizado en MySQL, endpoints documentados y consultas optimizadas.",
      retosTecnicos: [
        "Diseñar un modelo relacional normalizado con índices adecuados para reducir la latencia en reportes agregados.",
        "Separar las capas de validación, servicios de negocio y acceso a datos para facilitar pruebas automatizadas.",
      ],
      impacto:
        "Mayor integridad de los datos almacenados y tiempos de respuesta consistentes para aplicaciones cliente.",
    },
  },
];
