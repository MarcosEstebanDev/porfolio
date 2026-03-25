"use client";

const timeline = [
  {
    year: "2024 — 2025",
    title: "Analitycs E-commerce",
    role: "Full Stack Developer (proyecto personal)",
    description:
      "Diseñé y construí una plataforma SaaS multi-tenant completa: backend NestJS con 24 tests de integración, Angular 17 frontend, billing con Stripe, monitoreo con Sentry y WebSockets en tiempo real.",
    tags: ["NestJS", "Angular 17", "PostgreSQL", "Redis", "Stripe", "Docker"],
    color: "#6366f1",
  },
  {
    year: "2024",
    title: "Agenda API + .NET API",
    role: "Backend Developer",
    description:
      "API REST con NestJS + Prisma + Swagger para gestión de agenda. Paralelamente experimenté con C# / ASP.NET Core para expandir el stack a ecosistema Microsoft.",
    tags: ["NestJS", "Prisma", "C#", ".NET", "Swagger"],
    color: "#10b981",
  },
  {
    year: "2023",
    title: "Stack MERN & React",
    role: "Full Stack Developer",
    description:
      "Construí aplicaciones full-stack con el stack MERN — chat en tiempo real con Socket.io, CRUD con React + Node/Express + MongoDB. Primeros proyectos con TypeScript.",
    tags: ["React", "Node.js", "MongoDB", "Socket.io", "TypeScript"],
    color: "#f59e0b",
  },
  {
    year: "2022 — 2023",
    title: "Frontend & Python",
    role: "Frontend / Backend Developer",
    description:
      "Desarrollo frontend con JavaScript, HTML/CSS y Bootstrap. Introducción a Python con Flask/Django para APIs y scripting. Primeros proyectos Java con Spring.",
    tags: ["JavaScript", "Python", "Flask", "Django", "Java", "Bootstrap"],
    color: "#ef4444",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <p className="font-mono text-[#00ff88] text-sm mb-2">// trayectoria</p>
          <h2 className="text-3xl font-bold text-white">Cómo llegué hasta acá</h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-[#1a1a1a] -translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {timeline.map((item, i) => (
              <div
                key={item.year}
                className={`relative grid md:grid-cols-2 gap-8 items-start ${
                  i % 2 === 0 ? "" : "md:[&>div:first-child]:order-2"
                }`}
              >
                {/* Content */}
                <div
                  className={`border border-[#1a1a1a] rounded-xl bg-[#0d0d0d] p-6 hover:border-[#00ff88]/20 transition-colors ${
                    i % 2 === 0 ? "md:pr-12" : "md:pl-12"
                  }`}
                >
                  <div
                    className="w-1 h-full absolute top-0 left-0 rounded-l-xl"
                    style={{ background: item.color }}
                  />
                  <span className="font-mono text-xs text-[#00ff88] mb-2 block">{item.year}</span>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-gray-500 font-mono mt-0.5 mb-3">{item.role}</p>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">{item.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono px-2 py-0.5 rounded border border-[#1a1a1a] text-gray-500"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Timeline dot — desktop */}
                <div className="hidden md:flex absolute left-1/2 top-6 -translate-x-1/2 w-3 h-3 rounded-full border-2 border-[#00ff88] bg-[#0a0a0a] z-10" />

                {/* Empty col for alternating layout */}
                <div />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
