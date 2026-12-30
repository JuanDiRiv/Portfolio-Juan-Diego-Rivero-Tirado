"use client";

import { Container } from "@/components/ui/Container";
import { AnimatedSection, AnimatedDiv } from "@/components/ui/AnimatedSection";
import { ButtonLink } from "@/components/ui/button";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { useLocale } from "@/features/preferences/LocaleProvider";
import { getFeaturedProjects } from "@/data/projects";

export function FeaturedProjectsSection() {
  const { locale, t } = useLocale();
  const featured = getFeaturedProjects(locale);

  return (
    <AnimatedSection id="projects" className="scroll-mt-16 py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-3 mb-10">
          <span className="text-sm font-mono font-medium text-neon-magenta tracking-wider uppercase">
            {t.home.featuredProjectsTitle}
          </span>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {t.home.featuredProjectsHeading}
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((project, i) => (
            <AnimatedDiv
              key={project.id}
              delay={i === 0 ? 0 : 0.08 * ((i - 1) % 2)}
              className={i === 0 ? "md:col-span-2" : undefined}
            >
              <ProjectCard project={project} wide={i === 0} />
            </AnimatedDiv>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <ButtonLink
            href="/projects"
            variant="secondary"
            size="lg"
            dataTrack="projects_view_all"
          >
            {t.home.viewAllProjects}
          </ButtonLink>
        </div>
      </Container>
    </AnimatedSection>
  );
}
