"use client";
import { stack } from "@/data/portfolio";

const categories = Array.from(new Set(stack.map((s) => s.category)));

export default function About() {
  return (
    <section id="about" className="py-28 px-6 bg-[#0d0d0d]">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <p className="font-mono text-[#00ff88] text-sm mb-2">// sobre mí & stack</p>
          <h2 className="text-3xl font-bold text-white">Tecnologías que domino</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Value prop */}
          <div className="space-y-5">
            <p className="text-gray-400 leading-relaxed">
              Soy desarrollador Full Stack de Córdoba, Argentina, con experiencia en{" "}
              <span className="text-white">TypeScript, JavaScript y Python</span>. Construyo
              backends robustos con <span className="text-white">NestJS / Node.js</span>, frontends
              reactivos con <span className="text-white">Angular y React/Next.js</span>, y manejo
              bases de datos relacionales y NoSQL.
            </p>
            <p className="text-gray-400 leading-relaxed">
              También trabajo con <span className="text-white">Java (Spring)</span>,{" "}
              <span className="text-white">Python (Django / Flask)</span> y tengo experiencia en
              proyectos MERN, APIs REST, WebSockets y arquitecturas SaaS multi-tenant.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              {[
                { label: "Proyectos SaaS", value: "2+" },
                { label: "Tests escritos", value: "24" },
                { label: "Integrations", value: "Stripe + Sentry" },
                { label: "Open to remote", value: "100%" },
              ].map((stat) => (
                <div key={stat.label} className="border border-[#1a1a1a] rounded-lg p-4">
                  <p className="text-2xl font-bold text-[#00ff88] font-mono">{stat.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stack grid */}
          <div className="space-y-4">
            {categories.map((cat) => (
              <div key={cat}>
                <p className="text-xs font-mono text-gray-600 uppercase tracking-widest mb-2">
                  // {cat}
                </p>
                <div className="flex flex-wrap gap-2">
                  {stack
                    .filter((s) => s.category === cat)
                    .map((s) => (
                      <div key={s.name} className="group relative">
                        <span className="text-sm font-mono px-3 py-1.5 rounded border border-[#1a1a1a] text-gray-300 group-hover:border-[#00ff88]/40 group-hover:text-[#00ff88] transition-colors cursor-default block">
                          {s.name}
                        </span>
                        {/* Tooltip: level */}
                        <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#111] text-[#00ff88] text-xs font-mono px-2 py-0.5 rounded border border-[#00ff88]/20 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                          {s.level}%
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
