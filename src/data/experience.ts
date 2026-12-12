import type { ExperienceItem } from './types';

export const experience: ExperienceItem[] = [
  {
    id: 'ie-mercedes-paita',
    organization: 'I.E. Nuestra Señora de las Mercedes',
    location: 'Paita, Perú',
    role: {
      es: 'Practicante de Ingeniería de Software',
      en: 'Software Engineering Intern',
    },
    period: {
      es: 'Ago – Dic 2026',
      en: 'Aug – Dec 2026',
    },
    highlights: {
      es: [
        'Diseñé y desplegué un sistema automatizado de asistencia estudiantil con códigos QR, alertas por WhatsApp y agente analítico con Gemini AI.',
        'Lideré la puesta en marcha del piloto activo en 5to de secundaria (secciones A–H) sobre AWS EC2, Nginx, PM2 y MySQL.',
        'Ejecuté la migración masiva del padrón estudiantil desde SIAGIE (+1,300 estudiantes) asegurando integridad de datos.',
      ],
      en: [
        'Designed and deployed an automated QR student attendance system with WhatsApp parent alerts and a Gemini AI analytical agent.',
        'Launched and operated the live pilot across 5th-grade secondary sections (A–H) on AWS EC2, Nginx, PM2, and MySQL.',
        'Executed bulk student data migration from SIAGIE (+1,300 student records) with schema validation.',
      ],
    },
    stack: ['Node.js', 'Express', 'MySQL', 'Gemini AI', 'whatsapp-web.js', 'AWS EC2', 'Nginx', 'PM2'],
  },
  {
    id: 'diia-industrial-ai',
    organization: 'DIIA',
    location: 'Perú',
    role: {
      es: 'Practicante de Visión Computacional e IA Industrial',
      en: 'Computer Vision & Industrial AI Intern',
    },
    period: {
      es: 'Mar – Jun 2026',
      en: 'Mar – Jun 2026',
    },
    highlights: {
      es: [
        'Etiquetado de datasets industriales y EPP en CVAT.ai y entrenamiento de modelos YOLOv8 para detección y segmentación.',
        'Construcción de prototipos full-stack con FastAPI, React y Docker, culminando en la entrega del sistema de detección para paletizado (sistema-paletizador).',
        'Desarrollo de MVP satelital en Google Earth Engine para análisis de riesgo por proximidad entre vegetación y líneas eléctricas.',
      ],
      en: [
        'Annotated industrial and PPE datasets in CVAT.ai and trained YOLOv8 object detection and segmentation models.',
        'Built FastAPI, React, and Docker prototypes, delivering the industrial palletizing detection system (sistema-paletizador).',
        'Developed a satellite monitoring MVP in Google Earth Engine to assess vegetation encroachment risk near power lines.',
      ],
    },
    stack: ['Python', 'YOLOv8', 'OpenCV', 'CVAT.ai', 'FastAPI', 'React', 'Docker', 'Google Earth Engine'],
  },
  {
    id: 'freelance-web-ti',
    organization: 'Freelance',
    location: 'Piura / Paita, Perú',
    role: {
      es: 'Desarrollo Web y Soporte TI',
      en: 'Web Development & IT Support',
    },
    period: {
      es: '2025 – 2026',
      en: '2025 – 2026',
    },
    highlights: {
      es: [
        'Desarrollo de sitios comerciales a medida orientados a captación de clientes e integración de formularios operativos.',
        'Migración de servidores contables (Contasis sobre Windows 11 Pro) preservando continuidad operativa y respaldos.',
        'Diagnóstico y mantenimiento técnico especializado de estaciones de trabajo y redes locales.',
      ],
      en: [
        'Built custom commercial websites tailored to lead capture and operational form integrations.',
        'Migrated accounting servers (Contasis on Windows 11 Pro) preserving business continuity and data backups.',
        'Performed specialized workstation diagnostics, maintenance, and local network support.',
      ],
    },
    stack: ['React', 'Vite', 'Windows 11 Pro', 'Contasis', 'Soporte TI'],
  },
  {
    id: 'happy-esthetic',
    organization: 'Happy Esthetic',
    location: 'Piura, Perú',
    role: {
      es: 'Prácticas Preprofesionales',
      en: 'Pre-Professional Intern',
    },
    period: {
      es: 'Oct – Dic 2025',
      en: 'Oct – Dec 2025',
    },
    highlights: {
      es: [
        'Digitalización y estructuración de directorios clínicos, presupuestos y catálogo de servicios en Doctoclicq y Excel.',
        'Normalización de registros para agilizar la búsqueda de información operativa en recepción.',
      ],
      en: [
        'Digitized and structured clinical directories, treatment budgets, and service catalogs in Doctoclicq and Excel.',
        'Standardized operational records to speed up front-desk lookups.',
      ],
    },
    stack: ['Doctoclicq', 'Excel', 'Digitalización de datos'],
  },
];
