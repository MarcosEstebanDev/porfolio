"use client";
import { projects } from "@/data/portfolio";
import { GithubIcon } from "@/components/ui/Icons";
import { ExternalLink } from "lucide-react";
import FadeUp from "@/components/ui/FadeUp";

function ProjectCard({ p, compact = false }: { p: typeof projects[0]; compact?: boolean }) {
  return (
    <div className="group border border-[#1a1a1a] rounded-2xl bg-[#0d0d0d] overflow-hidden hover:border-[#00ff88]/20 transition-all duration-300 h-full flex flex-col">
      <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${p.color}, #00ff88)` }} />
      <div className={`p-6 flex flex-col flex-1 ${compact ? "" : "md:p-10"}`}>
        <div className="mb-4">
          <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">
            {p.stack[0]}
          </span>
          <h3 className="text-xl font-bold text-white mt-1">{p.title}</h3>
          <p className="text-[#00ff88] font-mono text-xs mt-0.5">{p.subtitle}</p>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">{p.description}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {p.stack.map((s) => (
            <span key={s} className="text-xs font-mono px-2 py-0.5 rounded border border-[#00ff88]/20 text-gray-500">
              {s}
            </span>
          ))}
        </div>
        <div className="flex gap-4 mt-auto">
          {p.links.github && (
            <a href={p.links.github} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono text-gray-400 hover:text-[#00ff88] transition-colors">
              <GithubIcon size={13} /> {p.links.githubClient ? "Backend" : "Código"}
            </a>
          )}
          {p.links.githubClient && (
            <a href={p.links.githubClient} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono text-gray-400 hover:text-[#00ff88] transition-colors">
              <GithubIcon size={13} /> Frontend
            </a>
          )}
          {p.links.demo && (
            <a href={p.links.demo} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono text-gray-400 hover:text-[#00ff88] transition-colors">
              <ExternalLink size={13} /> Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <p className="font-mono text-[#00ff88] text-sm mb-2">// proyectos destacados</p>
          <h2 className="text-3xl font-bold text-white">Lo que construí</h2>
        </div>

        {/* Featured — full layout */}
        {featured.map((p) => (
          <FadeUp key={p.id} delay={0.1}>
          <div className="group border border-[#1a1a1a] rounded-2xl bg-[#0d0d0d] overflow-hidden hover:border-[#00ff88]/20 transition-all duration-300 mb-10">
            <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${p.color}, #00ff88)` }} />
            <div className="p-8 md:p-10 grid md:grid-cols-2 gap-10">
              <div className="space-y-5">
                <div>
                  <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Proyecto destacado</span>
                  <h3 className="text-2xl font-bold text-white mt-1">{p.title}</h3>
                  <p className="text-[#00ff88] font-mono text-sm mt-0.5">{p.subtitle}</p>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">{p.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="text-xs font-mono px-2.5 py-1 rounded border border-[#00ff88]/20 text-gray-400">{s}</span>
                  ))}
                </div>
                <div className="flex gap-4 pt-1">
                  {p.links.github && (
                    <a href={p.links.github} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-mono text-gray-400 hover:text-[#00ff88] transition-colors">
                      <GithubIcon size={14} /> Backend
                    </a>
                  )}
                  {p.links.githubClient && (
                    <a href={p.links.githubClient} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-mono text-gray-400 hover:text-[#00ff88] transition-colors">
                      <GithubIcon size={14} /> Frontend
                    </a>
                  )}
                </div>
              </div>
              <div className="space-y-6 border-l border-[#1a1a1a] pl-8">
                <div>
                  <p className="text-xs font-mono text-gray-600 uppercase tracking-widest mb-2">// problema</p>
                  <p className="text-gray-400 text-sm leading-relaxed">{p.problem}</p>
                </div>
                <div>
                  <p className="text-xs font-mono text-gray-600 uppercase tracking-widest mb-2">// solución</p>
                  <p className="text-gray-400 text-sm leading-relaxed">{p.solution}</p>
                </div>
                <div>
                  <p className="text-xs font-mono text-gray-600 uppercase tracking-widest mb-2">// impacto</p>
                  <ul className="space-y-1.5">
                    {p.impact.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-gray-400">
                        <span className="text-[#00ff88] mt-0.5 shrink-0">▸</span>{item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            </div>
          </FadeUp>
        ))}

        {/* Rest — grid cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {rest.map((p, i) => (
            <FadeUp key={p.id} delay={i * 0.1}>
              <ProjectCard p={p} compact />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
