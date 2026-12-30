import type { Locale, Project, ProjectLink } from "@/lib/types";

type ProjectCopy = {
  title: string;
  type: string;
  description: string;
  highlights: string[];
  imageAlt: string;
  demoLabel?: string;
};

type ProjectEntry = {
  id: string;
  technologies: string[];
  image: string;
  demo?: string;
  /** Sin `repo`, la tarjeta indica que el código es privado. */
  repo?: string;
  featured?: boolean;
} & Record<Locale, ProjectCopy>;

/** El orden de esta lista es el orden en pantalla; el primero va en grande. */
const entries: ProjectEntry[] = [
  {
    id: "operations-platform",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Cloudflare Workers",
      "D1 (SQLite)",
      "Firebase Auth",
      "WebSockets",
      "Jest",
    ],
    image: "/projects/plataforma-operaciones.webp",
    featured: true,
    es: {
      title: "Plataforma de operaciones multicliente",
      type: "Plataforma web",
      description:
        "Proyecto freelance construido desde cero hasta producción. Reúne en un solo lugar los proyectos, los clientes, los cobros y el trabajo diario de un equipo de servicios.",
      highlights: [
        "Finanzas por cliente: acuerdos, facturas, pagos, gastos y presupuesto",
        "Tablero de tickets conectado con GitHub y actualizado en tiempo real",
        "Permisos por módulo, zona de clientes y chat",
      ],
      imageAlt:
        "Módulo de finanzas de la plataforma con flujo de caja, presupuesto y cobros por proyecto, con datos de ejemplo",
    },
    en: {
      title: "Multi-client operations platform",
      type: "Web platform",
      description:
        "Freelance project built from scratch through to production. It brings a service team's projects, clients, billing, and daily work into one place.",
      highlights: [
        "Finances per client: agreements, invoices, payments, expenses, and budget",
        "Ticket board connected to GitHub and updated in real time",
        "Per-module permissions, client area, and chat",
      ],
      imageAlt:
        "Finance module of the platform showing cash flow, budget, and billing per project, with sample data",
    },
  },
  {
    id: "cuewave",
    technologies: [
      "Swift",
      "SwiftUI",
      "Tauri",
      "Rust",
      "React",
      "Next.js",
      "Firebase",
    ],
    image: "/projects/cuewave.webp",
    featured: true,
    es: {
      title: "Cuewave: multitracks en vivo",
      type: "App multiplataforma",
      description:
        "Reproductor de multitracks para bandas y equipos de música. Funciona en iPhone, iPad, Mac y Windows, con un portal web para subir canciones y preparar setlists.",
      highlights: [
        "Motor de audio propio con todas las pistas sincronizadas",
        "Saltos entre secciones, loops, click y guías de voz",
        "Setlists compartidos con el equipo desde la web",
      ],
      imageAlt:
        "Pantalla de Cuewave con forma de onda por secciones, mezclador de pistas y setlist de ejemplo",
    },
    en: {
      title: "Cuewave: live multitracks",
      type: "Cross-platform app",
      description:
        "Multitrack player for bands and music teams. It runs on iPhone, iPad, Mac, and Windows, with a web portal to upload songs and prepare setlists.",
      highlights: [
        "Custom audio engine that keeps every track in sync",
        "Section jumps, loops, click, and voice cues",
        "Setlists shared with the team from the web",
      ],
      imageAlt:
        "Cuewave screen with a waveform split by sections, track mixer, and sample setlist",
    },
  },
  {
    id: "jewelry-inventory",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Firebase",
      "Jest",
    ],
    image: "/projects/inventario-joyeria.webp",
    featured: true,
    es: {
      title: "Inventario y ventas para joyería",
      type: "Plataforma web",
      description:
        "Sistema a medida para controlar cada pieza de una joyería, desde que sale del taller hasta que se vende.",
      highlights: [
        "Fichas con material, piedras, peso, costo y precio",
        "Registro de ventas y solicitudes del equipo",
        "Roles, permisos y exportación de reportes a Excel y PDF",
      ],
      imageAlt:
        "Inicio del sistema de inventario con joyas disponibles, vendidas y últimas ventas, con datos de ejemplo",
    },
    en: {
      title: "Jewelry inventory and sales",
      type: "Web platform",
      description:
        "Custom system that tracks every piece in a jewelry store, from the workshop to the sale.",
      highlights: [
        "Records with material, stones, weight, cost, and price",
        "Sales log and team requests",
        "Roles, permissions, and report export to Excel and PDF",
      ],
      imageAlt:
        "Inventory system home with available and sold pieces and latest sales, with sample data",
    },
  },
  {
    id: "san-marco",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Cloudflare",
      "GitHub Actions",
      "Vitest",
    ],
    image: "/projects/san-marco-cdi.webp",
    demo: "https://www.sanmarcocdi.edu.co/",
    featured: true,
    es: {
      title: "San Marco CDI: rediseño y migración",
      type: "Sitio web",
      description:
        "Nueva versión del sitio de una institución de preescolar y primaria en Cajicá. Migra de React con Vite a Next.js, con un diseño hecho desde cero. La versión nueva está en desarrollo.",
      highlights: [
        "Páginas de institución, admisiones y preguntas frecuentes",
        "Cada cambio se revisa en su propia URL antes de publicarse",
        "Lint, tipos y pruebas automáticas antes de cada despliegue",
      ],
      imageAlt:
        "Portada del nuevo sitio de San Marco CDI con ilustraciones infantiles y la sede",
      demoLabel: "Sitio actual",
    },
    en: {
      title: "San Marco CDI: redesign and migration",
      type: "Website",
      description:
        "New version of the website for a preschool and primary school in Cajicá, Colombia. It moves from React with Vite to Next.js, with a design made from scratch. The new version is in development.",
      highlights: [
        "Pages for the school, admissions, and FAQs",
        "Every change gets its own preview URL before release",
        "Linting, type checks, and automated tests before each deploy",
      ],
      imageAlt:
        "Home page of the new San Marco CDI site with children's illustrations and the school building",
      demoLabel: "Current site",
    },
  },
  {
    id: "aiv3x-web",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Cloudflare Workers",
      "Jest",
    ],
    image: "/projects/aiv3x-web.webp",
    demo: "https://aiv3x.com",
    featured: true,
    es: {
      title: "AIV3X: sitio corporativo",
      type: "Sitio web",
      description:
        "Sitio bilingüe para una agencia de desarrollo de software, con páginas de servicios, planes y proceso de trabajo, y un chat para hablar con el equipo.",
      highlights: [
        "Español e inglés con rutas propias",
        "Despliegue en Cloudflare con vista previa por cambio",
      ],
      imageAlt: "Portada del sitio de AIV3X con el titular Ideas que se convierten en software",
      demoLabel: "Ver sitio",
    },
    en: {
      title: "AIV3X: corporate website",
      type: "Website",
      description:
        "Bilingual website for a software development agency, with pages for services, plans, and process, plus a chat to talk to the team.",
      highlights: [
        "Spanish and English with their own routes",
        "Deployed on Cloudflare with a preview for every change",
      ],
      imageAlt: "AIV3X home page with a headline about turning ideas into software",
      demoLabel: "Visit site",
    },
  },
  {
    id: "cv-generator",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Zustand",
      "Firebase",
      "Claude API",
      "Vitest",
    ],
    image: "/projects/cv-generator.webp",
    demo: "https://cv-generator-one-orpin.vercel.app",
    repo: "https://github.com/JuanDiRiv/Cv-generator",
    featured: true,
    es: {
      title: "CVcraft: generador de CV con IA",
      type: "Aplicación web",
      description:
        "Editor de hojas de vida con vista previa en vivo, pensado para pasar filtros ATS y exportar en español e inglés.",
      highlights: [
        "Cuatro plantillas y secciones que se ordenan arrastrando",
        "Importa un PDF existente y lo convierte en un CV editable",
        "Reescribe y traduce los textos con IA",
      ],
      imageAlt:
        "Editor de CVcraft con las secciones a la izquierda y la vista previa del CV a la derecha, con datos de ejemplo",
      demoLabel: "Ver demo",
    },
    en: {
      title: "CVcraft: AI resume builder",
      type: "Web app",
      description:
        "Resume editor with live preview, designed to pass ATS filters and export in Spanish and English.",
      highlights: [
        "Four templates and drag-and-drop sections",
        "Imports an existing PDF and turns it into an editable resume",
        "Rewrites and translates copy with AI",
      ],
      imageAlt:
        "CVcraft editor with sections on the left and the resume preview on the right, with sample data",
      demoLabel: "View demo",
    },
  },
  {
    id: "subpilot",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Firebase",
      "OpenAI API",
      "Recharts",
    ],
    image: "/projects/subpilot.webp",
    featured: true,
    es: {
      title: "SubPilot: suscripciones y gastos fijos",
      type: "Aplicación web",
      description:
        "Controla suscripciones y pagos fijos en pesos y dólares, con analíticas y recordatorios por correo.",
      highlights: [
        "Lee recibos con OCR e IA para registrar gastos",
        "Convierte de USD a COP con la tasa del día",
      ],
      imageAlt: "Análisis de SubPilot con gastos por categoría, con datos de ejemplo",
    },
    en: {
      title: "SubPilot: subscriptions and fixed costs",
      type: "Web app",
      description:
        "Tracks subscriptions and recurring payments in Colombian pesos and US dollars, with analytics and email reminders.",
      highlights: [
        "Reads receipts with OCR and AI to log expenses",
        "Converts USD to COP at the daily rate",
      ],
      imageAlt: "SubPilot analytics with spending by category, with sample data",
    },
  },
  {
    id: "yesid-landing",
    technologies: ["Astro", "React", "TypeScript", "Tailwind CSS"],
    image: "/projects/landing-asesor.webp",
    demo: "https://yesid-abril-telecomunicaciones.com",
    es: {
      title: "Landing para asesor de telecomunicaciones",
      type: "Sitio web",
      description:
        "Página de ventas para un asesor independiente en Zipaquirá, con un objetivo claro: que el visitante le escriba por WhatsApp.",
      highlights: [
        "Sitio estático con SEO local",
        "Mensajes de WhatsApp distintos por botón para medir contactos",
      ],
      imageAlt: "Portada de la landing con planes de internet y botón de WhatsApp",
      demoLabel: "Ver sitio",
    },
    en: {
      title: "Landing page for a telecom advisor",
      type: "Website",
      description:
        "Sales page for an independent advisor in Zipaquirá, Colombia, with one clear goal: getting visitors to message on WhatsApp.",
      highlights: [
        "Static site with local SEO",
        "A different WhatsApp message per button to measure leads",
      ],
      imageAlt: "Landing page hero with internet plans and a WhatsApp button",
      demoLabel: "Visit site",
    },
  },
  {
    id: "qr-generator",
    technologies: ["Next.js", "React", "TypeScript", "SCSS"],
    image: "/projects/qrcode.png",
    demo: "https://qr-code-generator-chi-ten.vercel.app/editor",
    repo: "https://github.com/JuanDiRiv/qr-code-generator",
    es: {
      title: "Generador de códigos QR",
      type: "Aplicación web",
      description:
        "Crea códigos QR para enlaces, textos o contactos, con colores y estilos propios, y los descarga en varios formatos.",
      highlights: [],
      imageAlt: "Editor del generador de códigos QR",
      demoLabel: "Ver demo",
    },
    en: {
      title: "QR code generator",
      type: "Web app",
      description:
        "Creates QR codes for links, text, or contacts, with custom colors and styles, and downloads them in several formats.",
      highlights: [],
      imageAlt: "QR code generator editor",
      demoLabel: "View demo",
    },
  },
];

function localize(entry: ProjectEntry, locale: Locale): Project {
  const copy = entry[locale];
  const repo: ProjectLink = entry.repo
    ? { href: entry.repo }
    : { private: true };

  return {
    id: entry.id,
    title: copy.title,
    description: copy.description,
    type: copy.type,
    highlights: copy.highlights,
    technologies: entry.technologies,
    image: { src: entry.image, alt: copy.imageAlt },
    links: {
      demo: entry.demo
        ? { label: copy.demoLabel, href: entry.demo }
        : undefined,
      repo,
    },
    featured: entry.featured ?? false,
  };
}

export const projects: Record<Locale, Project[]> = {
  es: entries.map((entry) => localize(entry, "es")),
  en: entries.map((entry) => localize(entry, "en")),
};

export function getFeaturedProjects(locale: Locale) {
  return projects[locale].filter((project) => project.featured);
}
