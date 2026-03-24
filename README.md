# Plan — Portfolio Personal

## Objetivo
Portfolio minimalista e innovador para atraer recruiters seniors.
Stack: **Next.js 14 + TypeScript + Tailwind + Framer Motion**
Repo: https://github.com/MarcosEstebanDev/porfolio

## Propuesta visual

**Hero**: Terminal CLI animada — simula comandos reales en tiempo real
```
$ whoami
> Full Stack Developer — NestJS · Angular · PostgreSQL
$ skills --featured
> SaaS Architecture, REST APIs, Real-time Analytics, CI/CD
$ projects --latest
> Analitycs-ecommerce — SaaS de analítica para e-commerce
```

**Paleta**: Negro `#0a0a0a` · Verde terminal `#00ff88` · Blanco `#f5f5f5` · Gris `#888`
**Tipografía**: `Geist Mono` (terminal) + `Inter` (contenido)
**Animaciones**: Framer Motion — fade-in por sección al hacer scroll

---

## Secciones

| # | Sección | Descripción |
|---|---------|-------------|
| 1 | **Hero** | Terminal animada + CTA "Ver proyectos" + "Descargar CV" |
| 2 | **Projects** | Case studies con métricas de negocio, no solo tech |
| 3 | **Stack** | Grid de tecnologías con iconos + nivel de dominio |
| 4 | **About** | Párrafo de valor + timeline experiencia |
| 5 | **Contact** | Formulario + GitHub + LinkedIn |

---

## Lo que diferencia este portfolio de los demás

- 🖥️ **Terminal hero** — único, memorable, muestra personalidad técnica
- 📊 **Case studies con impacto** — "reduje latencia 40%" > "usé React"
- ⚡ **Performance** — Lighthouse >95, carga <1s (Next.js SSG)
- 🎨 **Micro-animaciones** — Framer Motion en cada entrada de sección
- 🌙 **Dark/Light mode** — toggle con transición suave
- 📱 **Mobile-first** — 100% responsive

---

## Stack técnico

```
Next.js 14 (App Router)     — framework
TypeScript                  — tipado
Tailwind CSS                — estilos
Framer Motion               — animaciones
next-themes                 — dark/light mode
EmailJS / Resend            — formulario de contacto sin backend
Vercel                      — deploy + dominio
```

---

## Orden de desarrollo

1. `setup` — Inicializar proyecto + configurar dependencias
2. `navbar` — Navegación sticky con scroll spy
3. `hero` — Terminal animada (el diferenciador clave)
4. `projects` — Case studies de proyectos
5. `about` — Stack + about me
6. `contact` — Formulario de contacto
7. `seo` — SEO, OG tags, deploy en Vercel

---

## Proyecto destacado: Analitycs-ecommerce

Formato de case study:
- **Problema**: E-commerces sin visibilidad de sus métricas clave
- **Solución**: SaaS multi-tenant con dashboard en tiempo real, forecasting y detección de anomalías
- **Stack**: NestJS · Angular 17 · PostgreSQL · Redis · WebSockets · Stripe
- **Impacto**: Dashboard con 10+ métricas, alertas automáticas, cohortes de retención
- **Links**: GitHub Backend · GitHub Frontend · Demo live
