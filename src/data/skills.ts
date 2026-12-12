import type { SkillGroup } from './types';

export const skillGroups: SkillGroup[] = [
  {
    id: 'ai-vision',
    title: {
      es: 'IA & Visión Computacional',
      en: 'AI & Computer Vision',
    },
    description: {
      es: 'Entrenamiento de modelos de detección/segmentación, agentes con Function Calling y servicios cognitivos.',
      en: 'Detection and segmentation models, Function Calling AI agents, and cloud cognitive APIs.',
    },
    items: [
      'Python',
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'OpenCV',
      'YOLOv8',
      'Gemini API',
      'Azure AI',
      'Pandas',
      'CVAT.ai',
    ],
  },
  {
    id: 'backend-data',
    title: {
      es: 'Backend & Datos',
      en: 'Backend & Data',
    },
    description: {
      es: 'APIs REST, autenticación JWT, migraciones masivas y modelado relacional y NoSQL.',
      en: 'REST APIs, JWT authentication, bulk migrations, and relational/NoSQL data modeling.',
    },
    items: [
      'Node.js',
      'Express',
      'FastAPI',
      'REST APIs',
      'MySQL',
      'MongoDB',
      'SQLite',
      'Apache Cassandra',
    ],
  },
  {
    id: 'frontend',
    title: {
      es: 'Frontend',
      en: 'Frontend',
    },
    description: {
      es: 'Interfaces responsivas, tipado estricto y arquitectura modular orientada a rendimiento.',
      en: 'Responsive interfaces, strict typing, and performance-oriented component architecture.',
    },
    items: [
      'React',
      'TypeScript',
      'JavaScript',
      'Vite',
      'Tailwind CSS',
      'Framer Motion',
    ],
  },
  {
    id: 'cloud-devops',
    title: {
      es: 'Cloud & DevOps',
      en: 'Cloud & DevOps',
    },
    description: {
      es: 'Despliegue en Linux/AWS, contenedorización, proxy inverso y operación continua en producción.',
      en: 'Linux/AWS deployment, containerization, reverse proxying, and production process management.',
    },
    items: [
      'AWS (EC2, S3, RDS)',
      'Docker',
      'Nginx',
      'PM2',
      'Render',
      'Git / GitHub',
    ],
  },
];
