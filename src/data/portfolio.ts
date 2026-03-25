export const personal = {
  name: "Marcos Esteban",
  role: "Full Stack Developer",
  tagline: "Desarrollador Full Stack en Córdoba, Argentina. TypeScript · Node.js · Angular · React · Python · Java.",
  location: "Argentina 🇦🇷",
  available: true,
  github: "https://github.com/MarcosEstebanDev",
  linkedin: "https://www.linkedin.com/in/marcos-godoy92/",
  email: "marcosestebandev@gmail.com",
  cv: "https://drive.google.com/file/d/14bsGDeNFjH4SG7jdobe972e4xNnfeWZe/view?usp=drive_link",
};

export const terminalLines = [
  { cmd: "whoami", output: "Marcos Godoy — Full Stack Developer · Córdoba, Argentina" },
  { cmd: "cat languages.txt", output: "TypeScript · JavaScript · Python · Java · C#" },
  { cmd: "cat frontend.txt", output: "Angular 17 · React · Next.js · Astro · Tailwind CSS" },
  { cmd: "cat backend.txt", output: "NestJS · Node/Express · Django · Flask · Spring Boot" },
  { cmd: "cat databases.txt", output: "PostgreSQL · MongoDB · MySQL · Redis" },
  { cmd: "cat status.json", output: '{ "openToWork": true, "remote": true, "location": "Córdoba, AR" }' },
];

export const projects = [
  {
    id: "analitycs-ecommerce",
    title: "Analitycs E-commerce",
    subtitle: "SaaS de analítica inteligente para e-commerce",
    description:
      "Plataforma multi-tenant que conecta tiendas Shopify y WooCommerce para centralizar métricas, detectar anomalías y predecir revenue con modelos de forecasting.",
    problem: "Los dueños de e-commerce toman decisiones a ciegas — sin saber qué productos mueren, qué clientes se van o cuándo baja la conversión.",
    solution: "Dashboard en tiempo real con WebSockets, detección automática de anomalías, cohortes de retención y forecasting con regresión lineal.",
    impact: [
      "10+ métricas de negocio en tiempo real vía WebSockets",
      "Detección automática de anomalías de revenue",
      "Forecasting de ingresos a 30/60/90 días",
      "Cohortes de retención de clientes",
      "24 tests de integración — 100% pass rate",
      "Billing con Stripe Checkout + multi-tenant",
    ],
    stack: ["NestJS", "Angular 17", "PostgreSQL", "Redis", "WebSockets", "Stripe", "Docker", "TypeScript"],
    links: {
      github: "https://github.com/MarcosEstebanDev/Analitycs-ecommerce",
      githubClient: "https://github.com/MarcosEstebanDev/Analitycs-ecommerce-client",
      demo: null,
    },
    featured: true,
    color: "#6366f1",
  },
  {
    id: "agenda-api",
    title: "Agenda API",
    subtitle: "REST API completa con NestJS + Prisma + Swagger",
    description:
      "API RESTful para gestión de agenda personal con autenticación JWT, ORM type-safe con Prisma y documentación automática con Swagger UI.",
    problem: "Necesitaba una API de producción con auth, validación, ORM y documentación lista para consumir desde cualquier frontend.",
    solution: "NestJS modular con Prisma ORM (PostgreSQL), guards JWT/Passport, DTOs con class-validator y Swagger expuesto en /api.",
    impact: [
      "Auth completa con JWT + bcrypt + Passport",
      "ORM type-safe con Prisma + migrations",
      "Documentación Swagger autogenerada",
      "Validación de entrada con class-validator",
    ],
    stack: ["NestJS", "TypeScript", "Prisma", "PostgreSQL", "JWT", "Swagger"],
    links: {
      github: "https://github.com/MarcosEstebanDev/Agenda-API",
      githubClient: null,
      demo: null,
    },
    featured: false,
    color: "#10b981",
  },
  {
    id: "chat-mern",
    title: "Chat MERN",
    subtitle: "Chat en tiempo real — stack MERN + Socket.io",
    description:
      "Aplicación de chat en tiempo real construida sobre el stack MERN completo. Mensajes instantáneos con Socket.io, usuarios con MongoDB y UI con React.",
    problem: "Demostrar dominio del stack MERN full-stack con comunicación bidireccional en tiempo real.",
    solution: "Node.js + Express como servidor HTTP/WebSocket, MongoDB + Mongoose para persistencia, React para la UI y Socket.io para el canal en tiempo real.",
    impact: [
      "Mensajería en tiempo real con Socket.io",
      "Stack MERN completo (MongoDB, Express, React, Node)",
      "Arquitectura cliente/servidor separada",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "JavaScript"],
    links: {
      github: "https://github.com/MarcosEstebanDev/chatMern",
      githubClient: null,
      demo: null,
    },
    featured: false,
    color: "#f59e0b",
  },
  {
    id: "net-api",
    title: ".NET REST API",
    subtitle: "API con C# + ASP.NET Core",
    description:
      "API RESTful construida con C# y ASP.NET Core. Demuestra capacidad de trabajo en ecosistema Microsoft además del mundo Node/TypeScript.",
    problem: "Expandir dominio a ecosistema .NET para poder trabajar en empresas con stack Microsoft.",
    solution: "ASP.NET Core con arquitectura de controladores, Entity Framework y manejo de errores estándar HTTP.",
    impact: [
      "Dominio de C# y ecosistema .NET",
      "Arquitectura MVC con ASP.NET Core",
      "Stack alternativo al ecosistema Node/TypeScript",
    ],
    stack: ["C#", ".NET", "ASP.NET Core", "REST API"],
    links: {
      github: "https://github.com/MarcosEstebanDev/net-api",
      githubClient: null,
      demo: null,
    },
    featured: false,
    color: "#8b5cf6",
  },
  {
    id: "fitnessfr",
    title: "Fitness App",
    subtitle: "Frontend de fitness con Next.js + TypeScript + Tailwind",
    description:
      "Aplicación de seguimiento fitness construida con Next.js App Router, TypeScript y Tailwind CSS. UI moderna con componentes reutilizables.",
    problem: "Construir un frontend de producción con las herramientas más demandadas del mercado actual.",
    solution: "Next.js 14 con App Router, TypeScript estricto, Tailwind CSS para el diseño y arquitectura de componentes escalable.",
    impact: [
      "Next.js 14 con App Router",
      "TypeScript estricto en todo el proyecto",
      "UI responsive con Tailwind CSS",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
    links: {
      github: "https://github.com/MarcosEstebanDev/fitnessfr",
      githubClient: null,
      demo: null,
    },
    featured: false,
    color: "#ef4444",
  },
];

export const stack = [
  // Languages
  { name: "TypeScript", category: "Lenguajes", level: 88 },
  { name: "JavaScript", category: "Lenguajes", level: 92 },
  { name: "Python", category: "Lenguajes", level: 72 },
  { name: "Java", category: "Lenguajes", level: 60 },
  { name: "C#", category: "Lenguajes", level: 55 },

  // Frontend
  { name: "Angular 17", category: "Frontend", level: 85 },
  { name: "React", category: "Frontend", level: 80 },
  { name: "Next.js", category: "Frontend", level: 78 },
  { name: "Astro", category: "Frontend", level: 65 },
  { name: "Tailwind CSS", category: "Frontend", level: 90 },
  { name: "Bootstrap", category: "Frontend", level: 82 },

  // Backend
  { name: "NestJS", category: "Backend", level: 85 },
  { name: "Node.js / Express", category: "Backend", level: 88 },
  { name: "Django", category: "Backend", level: 68 },
  { name: "Flask", category: "Backend", level: 65 },
  { name: "Spring Boot", category: "Backend", level: 55 },

  // Databases
  { name: "PostgreSQL", category: "Bases de datos", level: 82 },
  { name: "MongoDB", category: "Bases de datos", level: 75 },
  { name: "MySQL", category: "Bases de datos", level: 70 },
  { name: "Redis", category: "Bases de datos", level: 70 },

  // Tools & DevOps
  { name: "Docker", category: "Herramientas", level: 72 },
  { name: "Git / GitHub", category: "Herramientas", level: 90 },
  { name: "REST APIs", category: "Herramientas", level: 90 },
  { name: "WebSockets", category: "Herramientas", level: 75 },
  { name: "JWT / Auth", category: "Herramientas", level: 80 },
];
