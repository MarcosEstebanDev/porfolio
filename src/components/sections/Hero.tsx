"use client";
import { personal } from "@/data/portfolio";
import Terminal from "@/components/ui/Terminal";
import FadeUp from "@/components/ui/FadeUp";
import { LinkedinIcon, GithubIcon } from "@/components/ui/Icons";
import { Mail, ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center items-center px-6 pt-16">
      <div className="max-w-5xl w-full mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Left — text */}
        <FadeUp delay={0.1} className="space-y-6">
          {personal.available && (
            <div className="inline-flex items-center gap-2 text-xs font-mono border border-[#00ff88]/40 text-[#00ff88] px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
              Disponible para proyectos
            </div>
          )}

          <div>
            <p className="text-gray-500 font-mono text-sm mb-2">// {personal.location}</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              {personal.name}
            </h1>
            <h2 className="text-xl text-[#00ff88] font-mono mt-2">{personal.role}</h2>
          </div>

          <p className="text-gray-400 text-base leading-relaxed max-w-md">
            {personal.tagline}
          </p>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 border border-[#00ff88]/20 rounded-lg text-gray-400 hover:text-[#00ff88] hover:border-[#00ff88]/50 transition-colors"
            >
            <GithubIcon size={18} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 border border-[#00ff88]/20 rounded-lg text-gray-400 hover:text-[#00ff88] hover:border-[#00ff88]/50 transition-colors"
            >
            <LinkedinIcon size={18} />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="p-2.5 border border-[#00ff88]/20 rounded-lg text-gray-400 hover:text-[#00ff88] hover:border-[#00ff88]/50 transition-colors"
            >
              <Mail size={18} />
            </a>
            <a
              href="#projects"
              className="ml-4 flex items-center gap-2 text-sm font-mono text-[#00ff88] border border-[#00ff88]/40 px-4 py-2 rounded hover:bg-[#00ff88]/10 transition-colors"
            >
              Ver proyectos
            </a>
          </div>
        </FadeUp>

        {/* Right — Terminal */}
        <FadeUp delay={0.3}>
          <Terminal />
        </FadeUp>
      </div>

      {/* Scroll down cue */}
      <a
        href="#projects"
        className="mt-16 flex flex-col items-center gap-2 text-gray-600 hover:text-[#00ff88] transition-colors"
      >
        <span className="text-xs font-mono">scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </a>
    </section>
  );
}
