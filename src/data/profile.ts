import type { Locale, Profile } from "@/lib/types";

type LocalizedProfile = Record<Locale, Profile>;

export const profile: LocalizedProfile = {
  es: {
    name: "Juan Diego Rivero Tirado",
    headline: "Full-Stack Engineer | React, Next.js, Node.js, TypeScript",
    email: "juandirivero@gmail.com",
    location: "Chía, Cundinamarca, Colombia",
    summary:
      "Desarrollador full-stack con 5 años de experiencia construyendo aplicaciones web empresariales con JavaScript, TypeScript, React, Next.js y Node.js, incluyendo diseño e integración de APIs REST, bases de datos y flujos de CI/CD. He entregado soluciones con hasta un 60 % de mejora en tiempos de carga y avances medibles en Lighthouse y SEO.",
    headshot: {
      src: "/images/headshot.png",
      alt: "Foto de perfil de Juan Diego Rivero Tirado",
    },
    socials: {
      github: "https://github.com/JuanDiRiv",
      linkedin:
        "https://www.linkedin.com/in/juan-diego-rivero-tirado-95814423b/",
      whatsapp: {
        statusMessage: "Disponible · Suelo responder a la brevedad",
        placeholder: "Escribe tu mensaje…",
        chatMessage:
          "Hola, soy Juan Diego. Estoy abierto a oportunidades laborales y colaboraciones. ¿En qué puedo ayudarte?",
      },
    },
    cv: {
      es: "/pdf/Spanish-CV-Juan-Diego-Rivero-Tirado.pdf",
      en: "/pdf/English-CV-Juan-Diego-Rivero-Tirado.pdf",
    },
    softSkills: [
      "Comunicación clara y orientada a contexto",
      "Pensamiento crítico y resolución de problemas",
      "Ownership y foco en calidad",
      "Colaboración con diseño y backend",
    ],
    learningNow: ["Angular", "React Native"],
    hobbies: ["Fotografía", "Música", "Videojuegos"],
  },
  en: {
    name: "Juan Diego Rivero Tirado",
    headline: "Full-Stack Engineer | React, Next.js, Node.js, TypeScript",
    email: "juandirivero@gmail.com",
    location: "Chía, Cundinamarca, Colombia",
    summary:
      "Full-stack developer with 5 years of experience building enterprise web applications with JavaScript, TypeScript, React, Next.js, and Node.js, including REST API design and integration, databases, and CI/CD workflows. I have delivered solutions with up to a 60% improvement in load times and measurable gains in Lighthouse and SEO.",
    headshot: {
      src: "/images/headshot.png",
      alt: "Profile photo of Juan Diego Rivero Tirado",
    },
    socials: {
      github: "https://github.com/JuanDiRiv",
      linkedin:
        "https://www.linkedin.com/in/juan-diego-rivero-tirado-95814423b/",
      whatsapp: {
        statusMessage: "Available · I usually reply promptly",
        placeholder: "Type your message…",
        chatMessage:
          "Hi, I'm Juan Diego. How can I help you? I'm open to job opportunities and collaborations. Let me know how I can assist you. ",
      },
    },
    cv: {
      es: "/pdf/Spanish-CV-Juan-Diego-Rivero-Tirado.pdf",
      en: "/pdf/English-CV-Juan-Diego-Rivero-Tirado.pdf",
    },
    softSkills: [
      "Clear communication and context sharing",
      "Critical thinking and problem solving",
      "Ownership with quality focus",
      "Cross-functional collaboration",
    ],
    learningNow: ["Angular", "React Native"],
    hobbies: ["Photography", "Music", "Video games"],
  },
};
