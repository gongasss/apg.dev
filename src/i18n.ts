export type Lang = 'es' | 'en'

export const translations = {
  es: {
    hello: '¡Hola! Soy',
    name: 'Nombre',
    role: 'Desarrollador de Software.',
    cv: 'Ver CV',
    contact: 'Contacto',
    highlights: 'Destacados',
    projects: 'Proyectos',
    stack: 'Tecnologías',
    email: 'email@dominio.com',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  en: {
    hello: 'Hi!, I am',
    name: 'Name',
    role: 'Software Developer.',
    cv: 'View CV',
    contact: 'Contact',
    highlights: 'Highlights',
    projects: 'Projects',
    stack: 'Technologies',
    email: 'email@domain.com',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
} as const