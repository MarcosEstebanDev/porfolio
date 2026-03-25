"use client";
import { useState } from "react";
import { personal } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { Mail, Send } from "lucide-react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mailto fallback — replace with your preferred form service
    const mailto = `mailto:${personal.email}?subject=Contacto de ${form.name}&body=${encodeURIComponent(form.message)}%0A%0AEmail: ${form.email}`;
    window.location.href = mailto;
    setStatus("sent");
  };

  return (
    <section id="contact" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <p className="font-mono text-[#00ff88] text-sm mb-2">// contacto</p>
          <h2 className="text-3xl font-bold text-white">Hablemos</h2>
          <p className="text-gray-400 mt-3 max-w-md">
            Estoy abierto a oportunidades de trabajo remoto, proyectos freelance o simplemente una
            charla técnica.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Links */}
          <div className="space-y-5">
            {[
              { icon: GithubIcon, label: "GitHub", value: "@MarcosEstebanDev", href: personal.github },
              { icon: LinkedinIcon, label: "LinkedIn", value: "Marcos Godoy", href: personal.linkedin },
              { icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
            ].map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 border border-[#1a1a1a] rounded-xl hover:border-[#00ff88]/30 hover:bg-[#00ff88]/5 transition-all group"
              >
                <div className="p-2 border border-[#1a1a1a] rounded-lg group-hover:border-[#00ff88]/30 group-hover:text-[#00ff88] transition-colors">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-600 font-mono">{label}</p>
                  <p className="text-sm text-gray-300 group-hover:text-[#00ff88] transition-colors">
                    {value}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { name: "name", label: "nombre", type: "text", placeholder: "tu nombre" },
              { name: "email", label: "email", type: "email", placeholder: "tu@email.com" },
            ].map((f) => (
              <div key={f.name}>
                <label className="block text-xs font-mono text-gray-600 mb-1.5">
                  // {f.label}
                </label>
                <input
                  type={f.type}
                  required
                  placeholder={f.placeholder}
                  value={form[f.name as "name" | "email"]}
                  onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                  className="w-full bg-[#0d0d0d] border border-[#1a1a1a] text-white placeholder-gray-600 rounded-lg px-4 py-3 font-mono text-sm focus:outline-none focus:border-[#00ff88]/50 transition-colors"
                />
              </div>
            ))}

            <div>
              <label className="block text-xs font-mono text-gray-600 mb-1.5">// mensaje</label>
              <textarea
                required
                rows={4}
                placeholder="Hola Marcos, quiero hablar sobre..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-[#0d0d0d] border border-[#1a1a1a] text-white placeholder-gray-600 rounded-lg px-4 py-3 font-mono text-sm focus:outline-none focus:border-[#00ff88]/50 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-[#00ff88]/10 border border-[#00ff88]/40 text-[#00ff88] font-mono text-sm py-3 rounded-lg hover:bg-[#00ff88]/20 transition-colors"
            >
              <Send size={14} />
              {status === "sent" ? "¡Enviado!" : "Enviar mensaje"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
