"use client";
import { useEffect, useState } from "react";
import { personal } from "@/data/portfolio";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Inicio", href: "#hero" },
  { label: "Proyectos", href: "#projects" },
  { label: "Trayectoria", href: "#experience" },
  { label: "Stack", href: "#about" },
  { label: "Contacto", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0a0a0a]/90 backdrop-blur border-b border-[#00ff88]/10" : "bg-transparent"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="font-mono text-[#00ff88] font-bold tracking-tight text-lg">
          {`{ME}`}
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-gray-400 hover:text-[#00ff88] transition-colors font-mono"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={personal.cv}
              download
              className="text-xs border border-[#00ff88]/60 text-[#00ff88] px-4 py-1.5 rounded hover:bg-[#00ff88]/10 transition-colors font-mono"
            >
              ./cv.pdf
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button className="md:hidden text-gray-400" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#0d0d0d] border-b border-[#00ff88]/10 px-6 pb-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="block py-3 text-gray-400 hover:text-[#00ff88] font-mono text-sm border-b border-[#00ff88]/5"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a href={personal.cv} download className="block pt-3 text-[#00ff88] font-mono text-sm">
            ./cv.pdf
          </a>
        </div>
      )}
    </nav>
  );
}
