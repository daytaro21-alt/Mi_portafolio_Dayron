import type { LocalizedText } from './types';

export interface ProfileData {
  name: string;
  shortName: string;
  role: LocalizedText;
  credential: LocalizedText;
  location: LocalizedText;
  headline: LocalizedText;
  summary: LocalizedText;
  focusAreas: { es: string[]; en: string[] };
  availability: LocalizedText;
  contact: {
    githubUrl: string;
    githubHandle: string;
    whatsappNumber: string;
    whatsappUrl: string;
    /**
     * TODO: Completa tu URL real de LinkedIn cuando esté lista.
     * Mientras permanezca vacío, el enlace se omite para evitar rutas rotas.
     * Ejemplo: 'https://www.linkedin.com/in/dayron-talledo'
     */
    linkedinUrl: string;
    /**
     * TODO: Completa tu correo electrónico profesional cuando esté listo.
     * Mientras permanezca vacío, el enlace mailto se omite para evitar rutas rotas.
     * Ejemplo: 'dayron.talledo@ejemplo.com'
     */
    email: string;
  };
  /**
   * Ruta pública esperada para el currículum en PDF.
   * Coloca el archivo en `public/CV_Dayron_Talledo.pdf` para habilitar la descarga directa.
   */
  cvPath: string;
  cvFilename: string;
}

export const profile: ProfileData = {
  name: 'Dayron Iván Talledo Rojas',
  shortName: 'Dayron Talledo',
  role: {
    es: 'Ingeniero de Software con Inteligencia Artificial',
    en: 'Software Engineer with Artificial Intelligence',
  },
  credential: {
    es: 'SENATI, Zonal Piura — Egresado 2026',
    en: 'SENATI, Piura Campus — Class of 2026',
  },
  location: {
    es: 'Piura / Paita, Perú',
    en: 'Piura / Paita, Peru',
  },
  headline: {
    es: 'Sistemas Full-Stack, Visión Computacional y Agentes de IA en producción.',
    en: 'Full-Stack systems, Computer Vision, and AI Agents built for production.',
  },
  summary: {
    es: 'Diseño, desarrollo y despliego aplicaciones web, pipelines de visión artificial con YOLOv8 y flujos automatizados con agentes de IA sobre infraestructura cloud (AWS EC2, Docker, Nginx y MySQL) para entornos educativos, industriales y comerciales.',
    en: 'I design, build, and deploy web applications, YOLOv8 computer vision pipelines, and AI-agent automation workflows on cloud infrastructure (AWS EC2, Docker, Nginx, MySQL) across educational, industrial, and commercial environments.',
  },
  focusAreas: {
    es: [
      'Desarrollo Full-Stack',
      'Computer Vision',
      'Agentes de IA',
      'Automatización',
      'Despliegue Cloud',
    ],
    en: [
      'Full-Stack Development',
      'Computer Vision',
      'AI Agents',
      'Process Automation',
      'Cloud Deployment',
    ],
  },
  availability: {
    es: 'Disponible para roles de Ingeniería de Software / IA y proyectos freelance',
    en: 'Open to Software / AI Engineering roles and freelance engagements',
  },
  contact: {
    githubUrl: 'https://github.com/daytaro21-alt',
    githubHandle: 'github.com/daytaro21-alt',
    whatsappNumber: '+51 918 398 136',
    whatsappUrl: 'https://wa.me/51918398136',
    linkedinUrl: '',
    email: '',
  },
  cvPath: '/CV_Dayron_Talledo.pdf',
  cvFilename: 'CV_Dayron_Talledo.pdf',
};

export const uiCopy = {
  skipToContent: {
    es: 'Saltar al contenido principal',
    en: 'Skip to main content',
  },
  nav: {
    projects: { es: 'Proyectos', en: 'Projects' },
    experience: { es: 'Experiencia', en: 'Experience' },
    skills: { es: 'Stack', en: 'Stack' },
    education: { es: 'Formación', en: 'Education' },
    contact: { es: 'Contacto', en: 'Contact' },
    downloadCv: { es: 'CV (PDF)', en: 'Resume (PDF)' },
    menuOpen: { es: 'Abrir menú de navegación', en: 'Open navigation menu' },
    menuClose: { es: 'Cerrar menú de navegación', en: 'Close navigation menu' },
    toggleThemeLight: { es: 'Cambiar a modo claro', en: 'Switch to light theme' },
    toggleThemeDark: { es: 'Cambiar a modo oscuro', en: 'Switch to dark theme' },
    toggleLanguage: { es: 'Cambiar idioma a inglés', en: 'Switch language to Spanish' },
  },
  hero: {
    viewProjects: { es: 'Ver proyectos', en: 'View projects' },
    downloadCv: { es: 'Descargar CV', en: 'Download Resume' },
    metaRole: { es: 'Formación', en: 'Education' },
    metaLocation: { es: 'Ubicación', en: 'Location' },
    metaFocus: { es: 'Especialidad', en: 'Focus' },
    metaChannels: { es: 'Canales directos', en: 'Direct channels' },
  },
  cvNotice: {
    unavailable: {
      es: 'El archivo PDF del CV aún no está publicado en este entorno. Puedes solicitarlo directamente por WhatsApp.',
      en: 'The resume PDF is not published in this build yet. You can request it directly via WhatsApp.',
    },
    requestWhatsapp: {
      es: 'Solicitar por WhatsApp',
      en: 'Request on WhatsApp',
    },
    dismiss: {
      es: 'Cerrar aviso',
      en: 'Dismiss notice',
    },
  },
  projects: {
    eyebrow: { es: '01 / Casos técnicos', en: '01 / Selected Work' },
    title: { es: 'Proyectos destacados', en: 'Featured Projects' },
    subtitle: {
      es: 'Sistemas desplegados en producción, proyectos industriales de visión computacional y aplicaciones web orientadas a resolver cuellos de botella operativos.',
      en: 'Production deployments, industrial computer vision prototypes, and web applications engineered to solve operational bottlenecks.',
    },
    filters: {
      all: { es: 'Todos', en: 'All' },
      ai: { es: 'IA', en: 'AI' },
      fullstack: { es: 'Full-Stack', en: 'Full-Stack' },
      production: { es: 'Producción', en: 'Production' },
    },
    inspectButton: { es: 'Ver detalle técnico', en: 'Inspect architecture' },
    secondaryTitle: { es: 'Otros proyectos relevantes', en: 'Additional Relevant Projects' },
    secondarySubtitle: {
      es: 'Implementaciones académicas, municipales y de hardware que complementan mi experiencia en backend, ciencia de datos e IoT.',
      en: 'Municipal, backend, recommendation-engine, and hardware projects complementing my core engineering work.',
    },
    modal: {
      close: { es: 'Cerrar detalle', en: 'Close details' },
      problem: { es: 'Problema', en: 'Problem' },
      solution: { es: 'Solución técnica', en: 'Technical Solution' },
      impact: { es: 'Impacto y operación', en: 'Impact & Deployment' },
      architecture: { es: 'Decisiones de arquitectura', en: 'Architecture Highlights' },
      stack: { es: 'Stack tecnológico', en: 'Technology Stack' },
      mediaTitle: { es: 'Capturas del sistema', en: 'System Screenshots' },
      mediaPlaceholder: {
        es: 'Espacio preparado para capturas reales en /public/projects/. El sistema se encuentra documentado a nivel de arquitectura y stack.',
        en: 'Slot ready for production screenshots in /public/projects/. Architecture and stack details are documented above.',
      },
      viewRepo: { es: 'Ver repositorio', en: 'View repository' },
      viewDemo: { es: 'Abrir demo', en: 'Open live demo' },
      privateNote: {
        es: 'Repositorio o despliegue privado (cliente / institución). Disponible para demostración técnica en entrevista.',
        en: 'Private repository or deployment (client / institutional). Available for live technical walkthrough on request.',
      },
    },
  },
  experience: {
    eyebrow: { es: '02 / Trayectoria', en: '02 / Experience' },
    title: { es: 'Experiencia práctica', en: 'Hands-On Experience' },
    subtitle: {
      es: 'Participación directa en despliegues de producción, pipelines de visión artificial industrial y soporte de infraestructura.',
      en: 'Direct ownership across production deployments, industrial computer vision pipelines, and IT infrastructure migrations.',
    },
  },
  skills: {
    eyebrow: { es: '03 / Capacidades', en: '03 / Technical Stack' },
    title: { es: 'Stack técnico', en: 'Technical Stack' },
    subtitle: {
      es: 'Herramientas utilizadas en producción, pasantías industriales y desarrollo a medida, organizadas por dominio.',
      en: 'Tools used in production deployments, industrial internships, and client engineering, grouped by domain.',
    },
  },
  education: {
    eyebrow: { es: '04 / Credenciales', en: '04 / Credentials' },
    title: { es: 'Formación y certificaciones', en: 'Education & Certifications' },
    educationLabel: { es: 'Formación superior', en: 'Higher Education' },
    certificationsLabel: { es: 'Academias y certificaciones', en: 'Academies & Certifications' },
  },
  contact: {
    eyebrow: { es: '05 / Contacto', en: '05 / Contact' },
    title: {
      es: '¿Necesitas llevar un sistema o flujo con IA a producción?',
      en: 'Need to take a web system or AI workflow to production?',
    },
    subtitle: {
      es: 'Respondo consultas sobre oportunidades de ingeniería de software, desarrollo full-stack, visión computacional y automatización.',
      en: 'Reach out for software engineering roles, full-stack development, computer vision prototypes, or process automation.',
    },
    whatsappCta: { es: 'Escribir por WhatsApp', en: 'Message on WhatsApp' },
    githubCta: { es: 'Ver GitHub', en: 'View GitHub' },
    linkedinCta: { es: 'LinkedIn', en: 'LinkedIn' },
    emailCta: { es: 'Enviar correo', en: 'Send Email' },
    footerCredit: {
      es: 'Dayron Iván Talledo Rojas · Piura / Paita, Perú',
      en: 'Dayron Iván Talledo Rojas · Piura / Paita, Peru',
    },
  },
} as const;
