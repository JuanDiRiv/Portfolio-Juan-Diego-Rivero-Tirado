import type { Locale, SkillCategory, SkillItem } from "@/lib/types";

type LocalizedLabel = Record<Locale, string>;
type SkillEntry = Omit<SkillItem, "label"> & { label: string | LocalizedLabel };
type CategoryEntry = { id: string; title: LocalizedLabel; items: SkillEntry[] };

const same = (text: string): LocalizedLabel => ({ es: text, en: text });

const categories: CategoryEntry[] = [
  {
    id: "frontend",
    title: same("Front-end"),
    items: [
      { label: "JavaScript (ES6+)", icon: "js" },
      { label: "TypeScript", icon: "typescript" },
      { label: "React.js", icon: "react" },
      { label: "Next.js (SSR, SSG, ISR)", icon: "next" },
      { label: "HTML5", icon: "html" },
      { label: "CSS3", icon: "css" },
      { label: "SCSS", icon: "scss" },
      { label: "Tailwind CSS", icon: "tailwind" },
      { label: "Material UI", icon: "SiMui", color: "#007FFF" },
      { label: "SEO", icon: "seo" },
      { label: { es: "Accesibilidad", en: "Accessibility" }, icon: "FiUsers" },
      { label: { es: "Rendimiento web", en: "Performance optimization" }, icon: "FiActivity" },
      { label: { es: "Autenticación (OAuth, JWT)", en: "Authentication (OAuth, JWT)" }, icon: "FiShield" },
    ],
  },
  {
    id: "backend",
    title: same("Back-end"),
    items: [
      { label: "Node.js", icon: "node" },
      { label: "REST APIs", icon: "link" },
      { label: { es: "Arquitecturas front-end orientadas a APIs", en: "API-driven front-end architectures" }, icon: "FiLayers" },
    ],
  },
  {
    id: "db",
    title: { es: "Bases de datos", en: "Databases" },
    items: [
      { label: "MongoDB", icon: "mongodb" },
      { label: "Firebase", icon: "firebase" },
      { label: "Supabase", icon: "SiSupabase", color: "#3ECF8E" },
    ],
  },
  {
    id: "cloud_tools",
    title: { es: "Nube y plataformas", en: "Cloud & Platforms" },
    items: [
      { label: "AWS", icon: "aws" },
      { label: "Google Cloud", icon: "gcp" },
      { label: "Cloudflare", icon: "SiCloudflare", color: "#F38020" },
      { label: "Salesforce", icon: "salesforce" },
      { label: "Veeva", icon: "veeva" },
    ],
  },
  {
    id: "testing",
    title: { es: "Pruebas", en: "Testing" },
    items: [
      { label: { es: "Pruebas automatizadas", en: "Automated testing" }, icon: "cat-testing" },
      { label: "Jest", icon: "jest" },
      { label: "Cypress", icon: "cypress" },
    ],
  },
  {
    id: "devops",
    title: { es: "Control de versiones, CI/CD y despliegue", en: "Version Control, CI/CD & Deployment" },
    items: [
      { label: "Git", icon: "git" },
      { label: "GitHub", icon: "github" },
      { label: "GitLab", icon: "gitlab" },
      { label: "GitHub Actions", icon: "SiGithubactions", color: "#2088FF" },
      { label: "Docker", icon: "SiDocker", color: "#2496ED" },
      { label: "Vercel", icon: "vercel" },
    ],
  },
  {
    id: "ai-tools",
    title: { es: "Herramientas de IA", en: "AI Tools" },
    items: [
      { label: "Claude Code", icon: "SiClaudecode", color: "#D97757" },
      { label: "Codex", icon: "SiOpenai", color: "#10A37F" },
      { label: "Copilot", icon: "SiGithubcopilot", color: "#8B5CF6" },
    ],
  },
  {
    id: "methodologies",
    title: { es: "Metodologías y habilidades blandas", en: "Methodologies & Soft Skills" },
    items: [
      { label: "Agile (Scrum, Kanban)", icon: "cat-methods" },
      { label: { es: "Equipos multidisciplinarios", en: "Cross-functional teams" }, icon: "cat-methods" },
      { label: { es: "Mentoría técnica", en: "Technical mentoring" }, icon: "cat-methods" },
      { label: { es: "Resolución de problemas", en: "Problem solving" }, icon: "FiTool" },
      { label: { es: "Orientación a resultados", en: "Results orientation" }, icon: "FiActivity" },
    ],
  },
];

function localize(locale: Locale): SkillCategory[] {
  return categories.map((category) => ({
    id: category.id,
    title: category.title[locale],
    items: category.items.map((item) => ({
      ...item,
      label: typeof item.label === "string" ? item.label : item.label[locale],
    })),
  }));
}

export const skills: Record<Locale, SkillCategory[]> = {
  es: localize("es"),
  en: localize("en"),
};
