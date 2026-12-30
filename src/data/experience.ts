import type { Experience, Locale } from "@/lib/types";

export const experience: Record<Locale, Experience[]> = {
  es: [
    {
      id: "cloudstaff",
      role: "Senior Front-End Developer",
      company: "Cloudstaff",
      location: "Bogotá, Colombia",
      startDate: "2026-02",
      description:
        "Desarrollo front-end para marcas internacionales en colaboración con Zilker Trail.",
      highlights: [
        "Colaboré con Zilker Trail en proyectos para clientes internacionales como SKIMS, Skechers y Nespresso",
        "Desarrollé y mantuve funcionalidades e interfaces con Next.js, Sanity y Shopify, adaptadas a cada proyecto",
        "Implementé y mantuve flujos de CI/CD con GitHub Actions para proyectos internos y de clientes",
        "Automaticé flujos de trabajo e integré interfaces, automatizaciones y despliegues para entregar soluciones de principio a fin",
      ],
      technologies: ["Next.js", "React", "Sanity", "Shopify", "GitHub Actions"],
    },
    {
      id: "publicis",
      role: "Senior Front-End Engineer Specialist",
      company: "Publicis Groupe (Publicis Global Delivery)",
      location: "Bogotá, Colombia",
      startDate: "2023-09",
      endDate: "2025-12",
      description:
        "Aplicaciones empresariales con React y Next.js para clientes globales del sector farmacéutico.",
      highlights: [
        "Entregué más de 30 aplicaciones con SSR, SEO técnico y optimización de rendimiento: 60 % menos tiempo de carga y entre 40 y 60 % más en Lighthouse",
        "Diseñé y escalé sistemas de interfaz reutilizables con Tailwind CSS y Sass para varias líneas de producto",
        "Automaticé flujos front-end y procesos de interfaz, con un 70 % menos de tareas manuales",
        "Integré interfaces con APIs y servicios seguros en Node.js, incluidas dos integraciones en tiempo real con Salesforce",
      ],
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Sass", "Node.js", "Salesforce"],
    },
    {
      id: "fr-consulting",
      role: "Full-Stack Developer",
      company: "F/R Consulting & Training",
      location: "Argentina y Bogotá, Colombia",
      startDate: "2023-01",
      endDate: "2023-08",
      description:
        "Interfaces para flujos de chatbots, dashboards interactivos y formación técnica.",
      highlights: [
        "Desarrollé una interfaz gráfica con React y Cytoscape.js para crear y visualizar flujos de chatbots",
        "Implementé librerías de visualización de datos en dashboards interactivos, con un 40 % menos de tiempo de análisis para los clientes",
        "Colaboré con diseño, desarrollo y negocio, y dirigí talleres de React, Next.js y APIs REST para nuevos desarrolladores",
      ],
      technologies: ["React", "Next.js", "Cytoscape.js", "REST APIs"],
    },
    {
      id: "san-marco",
      role: "Full-Stack Developer",
      company: "San Marco CDI",
      location: "Cajicá, Colombia",
      startDate: "2022-01",
      endDate: "2023-01",
      description: "Migración y optimización del sitio web institucional.",
      highlights: [
        "Migré y optimicé el sitio con Next.js y Tailwind CSS, con un 60 % menos de tiempo de carga y mejor SEO técnico",
        "Implementé diseño responsive y mejoras de accesibilidad, con un 45 % de mejora en la experiencia móvil",
        "Apliqué buenas prácticas para mantener el código limpio, escalable y fácil de mantener",
      ],
      technologies: ["Next.js", "React", "Tailwind CSS", "SEO"],
    },
    {
      id: "digital-house",
      role: "Full-Stack Developer",
      company: "Digital House",
      location: "Argentina",
      startDate: "2021-06",
      endDate: "2021-12",
      description:
        "Aplicaciones web full-stack, de la experiencia de usuario a los servicios de back-end.",
      highlights: [
        "Desarrollé aplicaciones web con React, Node.js y MongoDB",
        "Construí una billetera digital para pagos y transferencias con Next.js y servicios en la nube",
        "Gestioné repositorios y flujos de CI/CD con GitLab, con un 25 % más de velocidad de entrega",
        "Colaboré con equipos multidisciplinarios con metodologías ágiles para priorizar entregas y resolver incidentes",
      ],
      technologies: ["React", "Next.js", "Node.js", "MongoDB", "GitLab"],
    },
  ],
  en: [
    {
      id: "cloudstaff",
      role: "Senior Front-End Developer",
      company: "Cloudstaff",
      location: "Bogotá, Colombia",
      startDate: "2026-02",
      description:
        "Front-end development for international brands in collaboration with Zilker Trail.",
      highlights: [
        "Collaborated with Zilker Trail on projects for international clients, including SKIMS, Skechers, and Nespresso",
        "Developed and maintained features and interfaces with Next.js, Sanity, and Shopify, adapted to each project",
        "Implemented and maintained CI/CD workflows with GitHub Actions for internal projects and client solutions",
        "Automated workflows and integrated interfaces, automations, and deployments to deliver end-to-end solutions",
      ],
      technologies: ["Next.js", "React", "Sanity", "Shopify", "GitHub Actions"],
    },
    {
      id: "publicis",
      role: "Senior Front-End Engineer Specialist",
      company: "Publicis Groupe (Publicis Global Delivery)",
      location: "Bogotá, Colombia",
      startDate: "2023-09",
      endDate: "2025-12",
      description:
        "Enterprise applications with React and Next.js for global clients in the pharmaceutical sector.",
      highlights: [
        "Delivered more than 30 applications with SSR, technical SEO, and performance optimization, cutting load times by 60% and improving Lighthouse scores by 40–60%",
        "Designed and scaled reusable interface systems with Tailwind CSS and Sass across several product lines",
        "Automated front-end workflows and interface processes, reducing manual tasks by 70%",
        "Integrated interfaces with APIs and secure Node.js services, including two real-time integrations with Salesforce",
      ],
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Sass", "Node.js", "Salesforce"],
    },
    {
      id: "fr-consulting",
      role: "Full-Stack Developer",
      company: "F/R Consulting & Training",
      location: "Argentina & Bogotá, Colombia",
      startDate: "2023-01",
      endDate: "2023-08",
      description:
        "Interfaces for chatbot flows, interactive dashboards, and technical training.",
      highlights: [
        "Developed a graphical interface with React and Cytoscape.js to create and visualize chatbot flows",
        "Implemented data visualization libraries for interactive dashboards, reducing clients' analysis time by 40%",
        "Collaborated with design, development, and business teams, and led workshops on React, Next.js, and REST APIs for new developers",
      ],
      technologies: ["React", "Next.js", "Cytoscape.js", "REST APIs"],
    },
    {
      id: "san-marco",
      role: "Full-Stack Developer",
      company: "San Marco CDI",
      location: "Cajicá, Colombia",
      startDate: "2022-01",
      endDate: "2023-01",
      description: "Migration and optimization of the institutional website.",
      highlights: [
        "Migrated and optimized the website with Next.js and Tailwind CSS, reducing load times by 60% and improving technical SEO",
        "Implemented responsive design and accessibility improvements, improving the mobile experience by 45%",
        "Applied best practices to keep code clean, scalable, and easy to maintain",
      ],
      technologies: ["Next.js", "React", "Tailwind CSS", "SEO"],
    },
    {
      id: "digital-house",
      role: "Full-Stack Developer",
      company: "Digital House",
      location: "Argentina",
      startDate: "2021-06",
      endDate: "2021-12",
      description:
        "Full-stack web applications, from user experience to back-end services.",
      highlights: [
        "Developed web applications with React, Node.js, and MongoDB",
        "Built a digital wallet for payments and transfers with Next.js and cloud services",
        "Managed repositories and CI/CD workflows with GitLab, increasing delivery speed by 25%",
        "Collaborated with cross-functional teams using agile methodologies to prioritize deliveries and resolve incidents",
      ],
      technologies: ["React", "Next.js", "Node.js", "MongoDB", "GitLab"],
    },
  ],
};
