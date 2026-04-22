export const personalInfo = {
  name: "Vanesa Vino Apaza",
  summary: "Estudiante de ingeniería en sistemas con experiencia creando soluciones web escalables y APIs robustas. Con experiencia freelance en desarrollo colaborativo usando metodologías ágiles. Apasionada por la integración de tecnologías emergentes como IA y consumo de APIs.",
  role: "Desarrollador Full Stack | Especialista en Backend y Base de Datos",
  email: "nskhvino@gmail.com",
  phone: "73726149",
  location: "Santa Cruz de la Sierra, Bolivia",
  github: "https://github.com/MikelKen"
};

export const experiences = [
  {
    company: "Eicap",
    role: "Desarrollador Full Stack",
    period: "Agosto 2025",
    description: "Diseñé e implementé un sistema contable integral de escritorio, desde el modelado de la base de datos hasta la interfaz de usuario.",
    responsibilities: [
      "Desarrollé el backend en Go utilizando el framework Wails, logrando una aplicación nativa de alto rendimiento.",
      "Arquitecturé una base de datos local robusta utilizando SQLite, garantizando la persistencia y portabilidad de los datos financieros.",
      "Creé una interfaz de usuario moderna y reactiva con React, optimizando la carga de datos contables complejos."
    ],
    technologies: ["Go", "Wails", "React", "SQLite"]
  },
  {
    company: "Dyra Travel",
    role: "Desarrollador Full Stack",
    period: "Enero - Junio 2025",
    description: "Desarrollé portal integral de clientes y sistema de gestión de paquetes turísticos desde cero.",
    responsibilities: [
      "Implementé solución de web scraping para extraer datos de operadoras sin API disponible (Mega Travel).",
      "Construí API REST robusta con Node.js/TypeScript para almacenamiento y gestión de datos de viajes.",
      "Desarrollo frontend responsivo con React para optimizar la experiencia de operadores de viajes.",
      "Colaboré en equipo multidisciplinario para entregar funcionalidades críticas del negocio."
    ],
    technologies: ["Node.js", "TypeScript", "React", "Web Scraping"]
  },
  {
    company: "Veterinaria Sarvet",
    role: "Desarrollador Backend",
    period: "Marzo - Junio 2024",
    description: "Participé en desarrollo colaborativo del backend usando NestJS para sistema de gestión veterinaria.",
    responsibilities: [
      "Implementé endpoints RESTful siguiendo mejores prácticas de arquitectura de software.",
      "Contribuí al diseño de APIs para módulos de citas, historiales clínicos y gestión de inventario.",
      "Trabajé bajo metodología Scrum con sprints organizados y revisiones periódicas de código."
    ],
    technologies: ["NestJS", "PostgreSQL", "Scrum"]
  }
];

export const projects = [
  {
    title: "Cuent AI Core",
    description: "Sistema de Generación de Contenido Multimedia con IA. Desarrollo colaborativo de API REST en Go para generación automatizada.",
    highlights: [
      "Arquitectura modular con inyección de dependencias",
      "Integración de múltiples servicios de IA",
      "Supabase como base de datos para persistencia"
    ],
    technologies: ["Go", "Supabase", "AI Integration"]
  }
];

export const education = [
  {
    degree: "Ingeniería en Sistemas",
    institution: "Universidad Autónoma Gabriel René Moreno",
    period: "En curso"
  }
];

export const skills = {
  languages: ["JavaScript", "TypeScript", "Java", "Go", "Python"],
  frameworks: ["NestJS", "Spring Boot", "Fiber (Go)", "Next.js", "Flutter", "React"],
  databases: ["PostgreSQL", "MongoDB", "Supabase", "SQL Server", "SQLite"],
  tools: ["Docker", "Git", "Google Cloud", "REST APIs", "WebSockets", "Google Gemini API"]
};

export const languages = [
  { language: "Español", level: "Nativo" },
  { language: "Inglés", level: "Intermedio" }
];
