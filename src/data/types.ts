export type Language = 'es' | 'en';

export type Theme = 'light' | 'dark';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface LocalizedList {
  es: string[];
  en: string[];
}

export type ProjectCategory = 'ai' | 'fullstack' | 'production';

export interface ProjectImage {
  src: string;
  alt: LocalizedText;
  caption?: LocalizedText;
}

export interface Project {
  id: string;
  index: string;
  title: LocalizedText;
  status: LocalizedText;
  isProduction?: boolean;
  categories: ProjectCategory[];
  summary: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  impact: LocalizedText;
  architectureHighlights: LocalizedList;
  stack: string[];
  /** Opcional: agrega capturas en /public/projects/... sin alterar el diseño si queda vacío */
  images?: ProjectImage[];
  /** Opcional: URL del repositorio en GitHub */
  repoUrl?: string;
  /** Opcional: URL de la aplicación desplegada o demo */
  demoUrl?: string;
}

export interface SecondaryProject {
  id: string;
  name: string;
  summary: LocalizedText;
  stack: string[];
  repoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  location?: string;
  role: LocalizedText;
  period: LocalizedText;
  highlights: LocalizedList;
  stack: string[];
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  items: string[];
}

export interface EducationItem {
  institution: string;
  campus: string;
  degree: LocalizedText;
  period: string;
  status: LocalizedText;
}

export interface CertificationItem {
  id: string;
  issuer: string;
  areas: LocalizedText;
}
