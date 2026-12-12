import type { CertificationItem, EducationItem } from './types';

export const education: EducationItem[] = [
  {
    institution: 'SENATI',
    campus: 'Zonal Piura',
    degree: {
      es: 'Ingeniería de Software con Inteligencia Artificial',
      en: 'Software Engineering with Artificial Intelligence',
    },
    period: '2024 – 2026',
    status: {
      es: 'Egresado 2026',
      en: 'Graduated 2026',
    },
  },
];

export const certifications: CertificationItem[] = [
  {
    id: 'cisco',
    issuer: 'Cisco Networking Academy',
    areas: {
      es: 'Redes y Ciberseguridad',
      en: 'Networking & Cybersecurity',
    },
  },
  {
    id: 'redhat',
    issuer: 'Red Hat Academy',
    areas: {
      es: 'Administración de Sistemas Linux',
      en: 'Linux Systems Administration',
    },
  },
  {
    id: 'oracle',
    issuer: 'Oracle Academy',
    areas: {
      es: 'Java Fundamentals y Programación Orientada a Objetos',
      en: 'Java Fundamentals & Object-Oriented Programming',
    },
  },
];
