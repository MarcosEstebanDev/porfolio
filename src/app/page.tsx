import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import { personal } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <About />
        <Contact />
      </main>
      <footer className="border-t border-[#1a1a1a] py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-gray-600">
            © {new Date().getFullYear()} {personal.name} — Construido con Next.js 14
          </p>
          <div className="flex gap-4">
            <a href={personal.github} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-[#00ff88] transition-colors">
              <GithubIcon size={16} />
            </a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-[#00ff88] transition-colors">
              <LinkedinIcon size={16} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
