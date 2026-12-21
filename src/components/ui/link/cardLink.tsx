import type { ReactNode } from "react";

import { cn } from "@/utilities/helpers/cn";

type CardLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
};

/**
 * Makes a whole card one link without wrapping the card in <a>. The link sits on the card's title,
 * and an invisible layer (`after:`) stretches it over the nearest `relative` ancestor, so a click
 * anywhere on the card opens `href` in a new tab. Other links in the card stay clickable by sitting
 * above that layer (`relative z-10`). The focus ring is drawn on the layer, just inside the card's edge,
 * because featured cards clip anything outside them (`overflow-hidden`).
 */
export function CardLink({ href, className, children }: CardLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "after:absolute after:inset-0 after:z-0 after:rounded-xl after:content-['']",
        "focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-accent",
        className,
      )}
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
