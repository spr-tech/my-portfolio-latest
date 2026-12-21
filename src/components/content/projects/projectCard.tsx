import Image from "next/image";
import type { CSSProperties } from "react";

import { Badge } from "@/components/ui/badge/badge";
import { TagList } from "@/components/ui/badge/tagList";
import { Card } from "@/components/ui/card/card";
import { CardLink } from "@/components/ui/link/cardLink";
import { ExternalLink } from "@/components/ui/link/externalLink";
import { Text } from "@/components/ui/typography/text";
import type { FeaturedProject, ProjectsPage } from "@/models/project";
import { cn } from "@/utilities/helpers/cn";

// The width at which the parent grid fits two 300px columns (2 × 18.75rem + 1.25rem gap). The grid
// is a container, so these classes switch exactly when the grid does, whatever the screen size.
const wide = {
  card: "@min-[38.75rem]:col-span-full @min-[38.75rem]:flex-row",
  image:
    "@min-[38.75rem]:aspect-auto @min-[38.75rem]:w-1/2 @min-[38.75rem]:shrink-0 @min-[38.75rem]:border-r @min-[38.75rem]:border-b-0",
  // Beside the text the frame can be taller than 16:10, so keep the headline corner in view.
  photo: "@min-[38.75rem]:object-left-top",
};

type ProjectCardProps = {
  project: FeaturedProject;
  labels: ProjectsPage["labels"];
  /** Stagger delay for the first-load entrance. */
  style?: CSSProperties;
  /**
   * For the first card only: its screenshot is the largest thing on screen on most phones (the
   * LCP element), so it loads straight away at high priority instead of lazily.
   */
  isPriority?: boolean;
  /**
   * Spans the whole row with the screenshot beside the text, once the grid has two columns. Used
   * for the first card when the count is odd, so no card is left alone with a gap beside it.
   */
  isWide?: boolean;
};

/** A featured project: full-width screenshot, then the problem and what was built. */
export function ProjectCard({ project, labels, style, isPriority = false, isWide = false }: ProjectCardProps) {
  const details = [
    { term: labels.problem, text: project.problem },
    { term: labels.built, text: project.built },
  ];

  return (
    <Card
      as="article"
      id={project.slug}
      padding="none"
      isInteractive
      style={style}
      className={cn("rise-on-load relative flex flex-col overflow-hidden", isWide && wide.card)}
    >
      <div
        className={cn(
          "relative aspect-16/10 overflow-hidden border-b border-border bg-surface-raised",
          isWide && wide.image,
        )}
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
          loading={isPriority ? "eager" : "lazy"}
          fetchPriority={isPriority ? "high" : "auto"}
          quality={90}
          className={cn(
            "object-cover object-top transition-transform duration-250 ease-out motion-safe:group-hover:scale-[1.04]",
            isWide && wide.photo,
          )}
        />
      </div>

      <div className="flex flex-1 flex-col gap-3.5 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <Text as="h3" size="heading">
            <CardLink href={project.liveUrl}>{project.title}</CardLink>
          </Text>
          <Badge>{project.badge}</Badge>
        </div>

        <dl className="flex flex-col gap-2.5">
          {details.map((detail) => (
            <div key={detail.term}>
              <Text as="dt" size="caption" weight="medium">
                {detail.term}
              </Text>
              <Text as="dd" size="small" className="mt-0.5">
                {detail.text}
              </Text>
            </div>
          ))}
        </dl>

        <TagList tags={project.tech} />

        {project.githubUrl && (
          <div className="mt-auto flex pt-1">
            {/* Above the card-wide link layer, so it opens GitHub, not the live site. */}
            <ExternalLink href={project.githubUrl} tone="muted" className="relative z-10">
              {labels.github}
            </ExternalLink>
          </div>
        )}
      </div>
    </Card>
  );
}
