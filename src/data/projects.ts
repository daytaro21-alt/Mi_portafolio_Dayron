import type { Project, SecondaryProject } from './types';

export const featuredProjects: Project[] = [
  {
    id: 'asistencia-qr-ia',
    index: '01',
    title: {
      es: 'Sistema de Asistencia Escolar con QR e IA',
      en: 'QR & AI School Attendance System',
    },
    status: {
      es: 'En producción',
      en: 'In production',
    },
    isProduction: true,
    categories: ['production', 'ai', 'fullstack'],
    summary: {
      es: 'Control de asistencia en tiempo real mediante QR, importación masiva desde SIAGIE, alertas automáticas por WhatsApp y consultas analíticas con Gemini AI.',
      en: 'Real-time QR attendance tracking, bulk SIAGIE student roster import, automated WhatsApp tardiness alerts, and analytical queries via Gemini AI.',
    },
    problem: {
      es: 'El registro manual de asistencia en secundaria generaba demoras en el ingreso, errores de transcripción con el padrón SIAGIE y falta de notificación oportuna a los apoderados ante tardanzas o inasistencias.',
      en: 'Manual attendance tracking caused bottlenecks at school entry, transcription errors against the official SIAGIE roster, and delayed parent notifications for tardiness or absences.',
    },
    solution: {
      es: 'Arquitectura backend en Node.js y Express con autenticación JWT y base de datos MySQL. Incorpora lectura rápida de códigos QR, importador masivo desde archivos SIAGIE, notificaciones automatizadas con whatsapp-web.js y un agente analítico basado en Gemini 2.5 Flash con Function Calling para responder consultas sobre métricas de asistencia.',
      en: 'Built a Node.js and Express backend backed by MySQL and JWT authentication. Integrated high-throughput QR scanning, bulk SIAGIE import pipelines, automated parent alerts via whatsapp-web.js, and a Gemini 2.5 Flash analytical agent using Function Calling to query structured attendance metrics.',
    },
    impact: {
      es: 'Desplegado en AWS EC2 detrás de Nginx y administrado con PM2. Piloto activo en 5to de secundaria (secciones A–H) tras migrar más de 1,300 registros estudiantiles desde SIAGIE.',
      en: 'Deployed on AWS EC2 behind Nginx and managed with PM2. Running live pilot across 5th-grade secondary sections (A–H) after migrating over 1,300 student records from SIAGIE.',
    },
    architectureHighlights: {
      es: [
        'Agente analítico con Gemini 2.5 Flash (@google/genai) y Function Calling sobre consultas SQL controladas.',
        'Envío automático de alertas de tardanza a padres mediante whatsapp-web.js.',
        'Migración masiva y normalización de padrón SIAGIE (+1,300 estudiantes).',
        'Despliegue en producción sobre AWS EC2 con proxy inverso Nginx y gestión de procesos PM2.',
      ],
      en: [
        'Analytical AI agent powered by Gemini 2.5 Flash (@google/genai) with Function Calling over validated SQL queries.',
        'Automated WhatsApp tardiness alerts triggered on late QR check-ins.',
        'Bulk data migration and normalization from SIAGIE spreadsheets (+1,300 students).',
        'Production Linux deployment on AWS EC2 using Nginx reverse proxy and PM2 process supervision.',
      ],
    },
    stack: [
      'Node.js',
      'Express',
      'MySQL',
      'JWT',
      'Gemini 2.5 Flash',
      '@google/genai',
      'whatsapp-web.js',
      'AWS EC2',
      'Nginx',
      'PM2',
    ],
    // Opcional: agrega rutas en public/projects/ cuando subas capturas reales
    images: [],
    repoUrl: undefined,
    demoUrl: undefined,
  },
  {
    id: 'costa-transport',
    index: '02',
    title: {
      es: 'Costa Transport E.I.R.L.',
      en: 'Costa Transport E.I.R.L.',
    },
    status: {
      es: 'Cliente real · Producción',
      en: 'Client · Production',
    },
    isProduction: true,
    categories: ['production', 'fullstack'],
    summary: {
      es: 'Rediseño comercial completo para empresa de transporte de carga en Paita con cotizador con validación de RUC, Libro de Reclamaciones virtual e integración con Google Sheets.',
      en: 'Full commercial web redesign for a freight logistics company in Paita featuring a RUC-validated quote builder, digital Complaints Book, and Google Sheets integration.',
    },
    problem: {
      es: 'La empresa necesitaba una presencia digital confiable que permitiera capturar solicitudes de cotización con datos fiscales válidos y cumplir con el Libro de Reclamaciones virtual sin depender de un backend costoso.',
      en: 'The logistics operator needed a trustworthy commercial site capable of capturing fiscally valid quote requests and fulfilling Peruvian digital Complaints Book regulations without heavy server maintenance.',
    },
    solution: {
      es: 'Aplicación web responsiva desarrollada con React, Vite y Tailwind CSS. Incluye flujo de cotización con validación de RUC, formulario normativo de Libro de Reclamaciones e integración directa con Google Sheets API para centralizar registros comerciales y operativos en tiempo real.',
      en: 'Engineered a responsive React, Vite, and Tailwind CSS web application featuring a RUC-validated quote request flow, a compliant virtual Complaints Book, and direct Google Sheets API integration so the operations team receives structured leads immediately.',
    },
    impact: {
      es: 'Sitio en producción utilizado por un cliente real del sector logística y transporte de carga en Paita, estandarizando la recepción de cotizaciones y reduciendo fricción administrativa.',
      en: 'Live in production for a real freight transport business in Paita, standardizing quote intake and streamlining administrative follow-up.',
    },
    architectureHighlights: {
      es: [
        'Validación de RUC en el flujo de cotización para filtrar solicitudes comerciales.',
        'Módulo de Libro de Reclamaciones virtual alineado al flujo operativo del cliente.',
        'Persistencia ligera sin sobrecosto de servidores mediante Google Sheets API.',
        'Interfaz optimizada para carga rápida en redes móviles de clientes corporativos.',
      ],
      en: [
        'RUC tax-ID validation built into the quote workflow to verify business inquiries.',
        'Virtual Complaints Book module aligned with local consumer compliance.',
        'Zero-maintenance lead persistence via Google Sheets API.',
        'Fast-loading responsive UI tailored for mobile corporate buyers.',
      ],
    },
    stack: ['React', 'Vite', 'Tailwind CSS', 'Google Sheets API'],
    images: [],
    repoUrl: undefined,
    demoUrl: undefined,
  },
  {
    id: 'paletizador-satelital-diia',
    index: '03',
    title: {
      es: 'Sistema Paletizador & Monitoreo Satelital (DIIA)',
      en: 'Palletizing Vision System & Satellite Monitoring (DIIA)',
    },
    status: {
      es: 'IA Industrial · DIIA',
      en: 'Industrial AI · DIIA',
    },
    categories: ['ai', 'fullstack'],
    summary: {
      es: 'Detección y segmentación industrial con YOLOv8 (sistema-paletizador) más MVP satelital en Google Earth Engine para riesgo entre vegetación y líneas eléctricas.',
      en: 'Industrial detection and segmentation with YOLOv8 (sistema-paletizador) plus a Google Earth Engine satellite MVP for vegetation-to-powerline encroachment risk.',
    },
    problem: {
      es: 'Las operaciones industriales requerían automatizar la inspección visual en líneas de paletizado y seguridad EPP, mientras que el área de infraestructura necesitaba evaluar de forma remota zonas de riesgo entre vegetación y tendido eléctrico.',
      en: 'Industrial plants needed automated visual inspection for palletizing lines and PPE safety, while infrastructure teams needed remote geospatial screening to identify vegetation encroaching on power lines.',
    },
    solution: {
      es: 'Curaduría y etiquetado de datasets industriales en CVAT.ai, entrenamiento de modelos YOLOv8 de detección y segmentación, exposición de inferencia mediante FastAPI con interfaz en React contenedorizada con Docker (`sistema-paletizador`), además de un MVP geoespacial en Google Earth Engine.',
      en: 'Curated and labeled industrial and PPE datasets in CVAT.ai, trained YOLOv8 detection and segmentation models, exposed inference via FastAPI with a Dockerized React frontend (`sistema-paletizador`), and built a geospatial risk MVP in Google Earth Engine.',
    },
    impact: {
      es: 'Entrega funcional del prototipo `sistema-paletizador` y validación temprana del flujo satelital durante la pasantía en DIIA, reduciendo tiempos de inspección manual.',
      en: 'Delivered the functional `sistema-paletizador` prototype and validated the satellite risk-screening workflow during the DIIA internship, reducing manual inspection effort.',
    },
    architectureHighlights: {
      es: [
        'Pipeline completo de visión computacional: anotación en CVAT.ai, entrenamiento YOLOv8 y postprocesamiento con OpenCV.',
        'Servicio de inferencia desacoplado en FastAPI consumido por frontend React.',
        'Entorno reproducible empaquetado con Docker para despliegue en planta o pruebas.',
        'Análisis geoespacial en Google Earth Engine para proximidad de vegetación a líneas eléctricas.',
      ],
      en: [
        'End-to-end computer vision pipeline: CVAT.ai labeling, YOLOv8 training, and OpenCV post-processing.',
        'Decoupled FastAPI inference API consumed by a React visualization UI.',
        'Containerized with Docker for reproducible plant testing and deployment.',
        'Geospatial screening in Google Earth Engine to detect vegetation proximity to power lines.',
      ],
    },
    stack: [
      'Python',
      'YOLOv8',
      'OpenCV',
      'CVAT.ai',
      'FastAPI',
      'React',
      'Docker',
      'Google Earth Engine',
    ],
    images: [],
    repoUrl: undefined,
    demoUrl: undefined,
  },
  {
    id: 'noir-blade-reservas',
    index: '04',
    title: {
      es: 'NOIR BLADE – Reservas para Barbería con WhatsApp',
      en: 'NOIR BLADE – Barbershop Booking with WhatsApp',
    },
    status: {
      es: 'Full-Stack · Mobile-First',
      en: 'Full-Stack · Mobile-First',
    },
    categories: ['fullstack'],
    summary: {
      es: 'Aplicación web mobile-first con flujo de reserva en 4 pasos, tarjeta dinámica de confirmación y adaptador para WhatsApp Cloud API.',
      en: 'Mobile-first booking web app with a 4-step reservation flow, dynamic confirmation card, and a WhatsApp Cloud API adapter.',
    },
    problem: {
      es: 'La coordinación manual de citas por chat generaba cruces de horarios, tiempos muertos de respuesta y abandono de clientes desde dispositivos móviles.',
      en: 'Manual appointment scheduling via chat led to double bookings, slow response times, and drop-offs among mobile customers.',
    },
    solution: {
      es: 'Interfaz mobile-first en React, TypeScript, Tailwind CSS y Framer Motion con reserva guiada en 4 pasos (servicio, barbero, fecha/hora y confirmación visual). Backend en Node.js, Express y SQLite empaquetado con Docker e integrado a un adaptador desacoplado para WhatsApp Cloud API.',
      en: 'Built a mobile-first React, TypeScript, Tailwind CSS, and Framer Motion interface with a 4-step booking wizard and dynamic confirmation pass. Paired with a Dockerized Node.js, Express, and SQLite backend featuring a decoupled WhatsApp Cloud API notification adapter.',
    },
    impact: {
      es: 'Flujo completo de reserva ejecutable en menos de un minuto desde el teléfono, con persistencia local ligera y arquitectura lista para envío oficial de plantillas por WhatsApp.',
      en: 'End-to-end mobile booking flow completable in under a minute, with lightweight SQLite persistence and a clean adapter ready for official WhatsApp template notifications.',
    },
    architectureHighlights: {
      es: [
        'Wizard interactivo de 4 pasos diseñado prioritariamente para pantallas móviles.',
        'Tarjeta dinámica de confirmación con resumen estructurado de la cita.',
        'Adaptador desacoplado para WhatsApp Cloud API en el backend Express.',
        'Persistencia en SQLite y despliegue portable mediante Docker.',
      ],
      en: [
        '4-step guided booking wizard engineered mobile-first.',
        'Dynamic confirmation card summarizing service, barber, and schedule.',
        'Decoupled WhatsApp Cloud API adapter layer in the Express backend.',
        'Portable SQLite persistence packaged with Docker.',
      ],
    },
    stack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'Node.js',
      'Express',
      'SQLite',
      'Docker',
    ],
    images: [],
    repoUrl: undefined,
    demoUrl: undefined,
  },
  {
    id: 'gestion-psicologica-escolar',
    index: '05',
    title: {
      es: 'Sistema de Gestión Psicológica Escolar',
      en: 'School Psychological Management System',
    },
    status: {
      es: 'Institucional · Full-Stack',
      en: 'Institutional · Full-Stack',
    },
    categories: ['fullstack', 'production'],
    summary: {
      es: 'Plataforma institucional con carga masiva desde Excel SIAGIE y generación automática de reportes ejecutivos en PDF y Excel.',
      en: 'Institutional platform featuring bulk Excel SIAGIE ingestion and automated executive report generation in PDF and Excel.',
    },
    problem: {
      es: 'El departamento de psicología escolar consolidaba seguimientos en hojas dispersas, dificultando la trazabilidad por estudiante y consumiendo horas en la elaboración de reportes periódicos para dirección.',
      en: 'School counselors tracked student follow-ups across fragmented spreadsheets, hindering case traceability and requiring hours of manual formatting for leadership reports.',
    },
    solution: {
      es: 'Plataforma web full-stack contenerizada en Docker que centraliza expedientes y atenciones, importa automáticamente el padrón estudiantil desde plantillas Excel SIAGIE y genera reportes ejecutivos exportables en PDF y Excel.',
      en: 'Developed a Dockerized full-stack web platform that centralizes counseling records, bulk-imports student rosters directly from SIAGIE Excel files, and generates executive PDF and Excel reports automatically.',
    },
    impact: {
      es: 'Elimina la digitación manual del padrón institucional y estandariza los informes de gestión psicológica listos para entrega directiva.',
      en: 'Eliminates manual student roster entry and standardizes counseling reports for school leadership.',
    },
    architectureHighlights: {
      es: [
        'Procesador de carga masiva compatible con el formato Excel SIAGIE.',
        'Generación automatizada de reportes ejecutivos en PDF y hojas Excel.',
        'Empaquetado en contenedores Docker para instalación predecible en entorno institucional.',
      ],
      en: [
        'Bulk ingestion parser aligned with official SIAGIE Excel exports.',
        'Automated executive reporting pipeline outputting both PDF and Excel.',
        'Dockerized runtime for predictable institutional deployment.',
      ],
    },
    stack: ['Full-Stack Web', 'Docker', 'Excel SIAGIE', 'Reportes PDF/Excel'],
    images: [],
    repoUrl: undefined,
    demoUrl: undefined,
  },
  {
    id: 'innovbot-azure',
    index: '06',
    title: {
      es: 'InnovBot – Asistente Conversacional Empresarial',
      en: 'InnovBot – Enterprise Conversational Assistant',
    },
    status: {
      es: 'IA · Cloud Cognitive',
      en: 'AI · Cloud Cognitive',
    },
    categories: ['ai'],
    summary: {
      es: 'Chatbot híbrido de clasificación de intenciones y preguntas frecuentes conectado a servicios cognitivos en Microsoft Azure.',
      en: 'Hybrid intent-classification and FAQ chatbot powered by Microsoft Azure cognitive language services.',
    },
    problem: {
      es: 'Equipos de atención reciben un alto volumen de consultas repetitivas y solicitudes operativas que requieren enrutamiento rápido sin saturar al personal.',
      en: 'Support teams handle high volumes of repetitive inquiries and routing requests that slow down response times for complex cases.',
    },
    solution: {
      es: 'Backend en Python y FastAPI que orquesta una arquitectura conversacional híbrida sobre Microsoft Azure AI Language Studio, combinando Conversational Language Understanding (CLU) para detección de intenciones con Custom Question Answering (CQA) para base de conocimiento.',
      en: 'Built a Python and FastAPI orchestration service integrating Microsoft Azure AI Language Studio, combining Conversational Language Understanding (CLU) for intent routing with Custom Question Answering (CQA) for knowledge-base retrieval.',
    },
    impact: {
      es: 'Respuestas consistentes y auditables con separación clara entre flujos transaccionales (intenciones) y consultas informativas (FAQ).',
      en: 'Consistent, auditable responses with clear separation between transactional intents and knowledge-base FAQs.',
    },
    architectureHighlights: {
      es: [
        'Orquestación híbrida CLU (intenciones/entidades) + CQA (base de conocimiento).',
        'API REST ligera en Python y FastAPI lista para integrarse a canales web o mensajería.',
        'Manejo de umbrales de confianza y respuestas de respaldo controladas.',
      ],
      en: [
        'Hybrid orchestration combining Azure CLU (intents/entities) and CQA (FAQ knowledge base).',
        'Lightweight Python and FastAPI REST API ready to plug into web or chat channels.',
        'Confidence-threshold routing with controlled fallback responses.',
      ],
    },
    stack: ['Python', 'FastAPI', 'Azure AI Language Studio', 'CLU', 'CQA'],
    images: [],
    repoUrl: undefined,
    demoUrl: undefined,
  },
];

export const secondaryProjects: SecondaryProject[] = [
  {
    id: 'sga-yau',
    name: 'SGA-Yau',
    summary: {
      es: 'Sistema de Gestión Automatizada Municipal orientado a digitalizar trámites y control administrativo.',
      en: 'Municipal Automated Management System built to digitize local administrative workflows.',
    },
    stack: ['Full-Stack Web', 'Automatización'],
  },
  {
    id: 'botica-nova-salud',
    name: 'Botica Nova Salud',
    summary: {
      es: 'Plataforma de gestión farmacéutica full-stack con control de inventario, ventas y autenticación por roles.',
      en: 'Full-stack pharmacy management platform covering inventory, sales tracking, and role-based auth.',
    },
    stack: ['Node.js', 'Express', 'JWT', 'MySQL'],
  },
  {
    id: 'noccontrol',
    name: 'Noccontrol',
    summary: {
      es: 'Motor de recomendación por similitud implementado en Python sobre un catálogo real de 173 productos.',
      en: 'Similarity-based recommendation engine implemented in Python across a 173-product catalog.',
    },
    stack: ['Python', 'Scikit-learn', 'Pandas'],
  },
  {
    id: 'prototipos-iot',
    name: 'Prototipos IoT',
    summary: {
      es: 'Automatización, control de acceso físico y telemetría básica con Arduino Uno/MEGA y NodeMCU ESP8266.',
      en: 'Hardware automation, physical access control, and telemetry prototypes with Arduino Uno/MEGA and NodeMCU ESP8266.',
    },
    stack: ['Arduino Uno/MEGA', 'ESP8266', 'C++', 'Sensores'],
  },
];
