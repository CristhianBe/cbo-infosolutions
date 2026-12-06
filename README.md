# CBO InfoSolutions

Sitio web de CBO InfoSolutions: desarrollo de sistemas de gestión, aplicaciones
y sitios web a medida para empresas de Guanacaste, Costa Rica.

Construido con **Astro** + **Tailwind CSS** + **GSAP** (animaciones con ScrollTrigger).

## Requisitos
- Node.js 18 o superior

## Comandos

```bash
npm install        # instalar dependencias (la primera vez)
npm run dev        # servidor local en http://localhost:4321
npm run build      # genera el sitio estático en dist/
npm run preview    # previsualiza el build
```

## Estructura

```
src/
  components/   Header, Footer (reutilizables en todas las páginas)
  layouts/      Layout.astro (plantilla base: head, fuentes, scripts)
  pages/        index, servicios, brasa, proyectos, contacto y 404 (una ruta por archivo)
  scripts/      animations.js (GSAP + menú móvil)
  styles/       global.css (Tailwind)
public/         favicon y archivos estáticos
tailwind.config.mjs   paleta, tipografías y tokens del diseño
```

## Publicar
`npm run build` genera `dist/`, que se puede subir a GitHub Pages,
Netlify o Cloudflare Pages (sitio estático, sin servidor).
