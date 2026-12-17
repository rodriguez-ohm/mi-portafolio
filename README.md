# Portafolio · Isleni Rodríguez

Portafolio personal de una ingeniera electrónica que hoy construye interfaces web. Es una sola
página, responsive y accesible, hecha con React, TypeScript y Tailwind CSS.

**En vivo:** [isleni-rodriguez.vercel.app](https://isleni-rodriguez.vercel.app)

![Página de inicio del portafolio con el nombre Isleni Rodríguez sobre un bloque color vino](docs/screenshot.webp)

## Qué incluye

- **Siete secciones:** navegación, presentación, sobre mí, habilidades, proyectos, contacto y pie de
  página.
- **Modo oscuro** que sigue la preferencia del sistema y recuerda la elección entre visitas, sin
  parpadeo al cargar.
- **Accesibilidad (WCAG AA):** HTML semántico, enlace para saltar al contenido, navegación completa
  con teclado, foco visible y contraste revisado en ambos modos.
- **Contenido separado de los componentes:** textos, proyectos y habilidades viven en `src/data/`,
  así que el portafolio se actualiza sin tocar la interfaz.
- **SEO y redes:** título, meta descripción, etiquetas Open Graph e imagen para compartir el enlace.
- **Animaciones sutiles** que se desactivan si la persona prefiere reducir el movimiento.

## Tecnologías

| Tecnología        | Para qué se usa                               |
| ----------------- | --------------------------------------------- |
| React             | Interfaz con componentes reutilizables        |
| TypeScript        | Tipado estricto, sin `any`                    |
| Vite              | Servidor de desarrollo y build                |
| Tailwind CSS      | Estilos a partir de un sistema de diseño      |
| ESLint y Prettier | Calidad y formato automático del código       |
| Figma             | Bocetos y sistema de diseño (`docs/`)         |
| Vercel            | Despliegue continuo: cada merge a `main` sale |

## Cómo ejecutarlo

Necesitas [Node.js](https://nodejs.org) 22 o superior.

```bash
git clone https://github.com/rodriguez-ohm/mi-portafolio.git
cd mi-portafolio
npm install
npm run dev
```

| Comando          | Qué hace                                           |
| ---------------- | -------------------------------------------------- |
| `npm run dev`    | Abre el sitio en local con recarga automática      |
| `npm run build`  | Revisa los tipos y genera la versión de producción |
| `npm run lint`   | Busca errores y malas prácticas con ESLint         |
| `npm run format` | Da formato a todo el código con Prettier           |

## Estructura

```
mi-portafolio/
├── docs/                # brief, sistema de diseño y maquetas
├── public/              # favicon, CV, íconos, capturas e imagen Open Graph
├── src/
│   ├── components/
│   │   ├── layout/      # Navbar, Footer, Section
│   │   ├── sections/    # Hero, About, Skills, Projects, Contact
│   │   └── ui/          # Button, Card, Tag, ThemeToggle
│   ├── data/            # contenido del sitio
│   ├── hooks/           # useTheme (modo oscuro)
│   ├── types/           # interfaces de TypeScript
│   ├── App.tsx          # une todas las secciones
│   ├── main.tsx         # punto de entrada
│   └── index.css        # Tailwind, colores y estilos globales
└── index.html           # metadatos SEO y script del modo oscuro
```

## Forma de trabajo

Cada tarea es un issue del tablero Kanban, se desarrolla en su propia rama y entra a `main` con un
pull request. Los commits siguen [Conventional Commits](https://www.conventionalcommits.org/es/).

## Créditos

Íconos de [Simple Icons](https://simpleicons.org) (CC0) y [Lucide](https://lucide.dev) (ISC).
Tipografías Young Serif y Atkinson Hyperlegible (OFL), alojadas en el proyecto con [Fontsource](https://fontsource.org).
