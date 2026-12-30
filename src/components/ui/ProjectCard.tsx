"use client";

import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/lib/icon";
import { cn } from "@/lib/cn";
import type { Project } from "@/lib/types";
import { useLocale } from "@/features/preferences/LocaleProvider";

/** `wide` pone la captura junto al texto en escritorio: para el proyecto que abre la sección. */
export function ProjectCard({
  project,
  wide = false,
  headingLevel: Heading = "h3",
}: {
  project: Project;
  wide?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const { t } = useLocale();
  const demo = project.links?.demo;
  const repo = project.links?.repo;

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-[0_0_40px_rgba(var(--accent-rgb),0.1)] glass",
        wide && "lg:grid lg:grid-cols-[1.5fr_1fr]"
      )}
    >
      <div
        className={cn(
          "relative aspect-16/10 overflow-hidden border-b border-border/60 bg-muted",
          wide && "lg:aspect-auto lg:border-b-0 lg:border-r"
        )}
      >
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          className="object-cover object-left-top transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
          sizes={
            wide
              ? "(max-width: 1024px) 100vw, 660px"
              : "(max-width: 768px) 100vw, 540px"
          }
        />
      </div>

      <div className={cn("flex flex-1 flex-col p-5 sm:p-6", wide && "lg:p-8")}>
        {project.type ? (
          <p className="font-mono text-xs font-medium text-accent">
            {project.type}
          </p>
        ) : null}
        <Heading
          className={cn(
            "mt-2 text-lg font-semibold tracking-tight text-balance",
            wide && "lg:text-2xl"
          )}
        >
          {project.title}
        </Heading>
        <p className="mt-2 text-sm leading-6 text-muted-foreground text-pretty">
          {project.description}
        </p>

        {project.highlights?.length ? (
          <ul className="mt-4 space-y-2">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-sm leading-6 text-foreground/85"
              >
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
                {highlight}
              </li>
            ))}
          </ul>
        ) : null}

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-border bg-background/50 px-2 py-0.5 text-xs font-medium text-muted-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          {demo?.href ? (
            <ButtonLink
              href={demo.href}
              external
              size="sm"
              ariaLabel={`${demo.label ?? "Demo"}: ${project.title}`}
              dataTrack={`project_${project.id}_demo`}
            >
              {demo.label ?? "Demo"}
              <Icon name="external" className="h-4 w-4" />
            </ButtonLink>
          ) : null}

          {repo?.href ? (
            <ButtonLink
              href={repo.href}
              external
              variant="secondary"
              size="sm"
              ariaLabel={`${t.common.viewCode}: ${project.title}`}
              dataTrack={`project_${project.id}_repo`}
            >
              <Icon name="github" className="h-4 w-4" />
              {t.common.viewCode}
            </ButtonLink>
          ) : (
            <span className="inline-flex h-9 items-center gap-2 px-1 text-xs text-muted-foreground">
              <Icon name="cat-security" className="h-3.5 w-3.5" />
              {t.common.private}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
