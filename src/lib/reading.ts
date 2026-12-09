import type { Lens } from "./studio";

/** Whole minutes at a relaxed 220 words a minute, never less than one. */
export const readingMinutes = (body = "") => Math.max(1, Math.round(body.trim().split(/\s+/).length / 220));

/** Each lens borrows the colour of the path it belongs to. */
export const lensColor = { build: "technology", create: "creativity", question: "philosophy", ground: "family" } as const satisfies Record<Lens, string>;

/** Inline custom properties that let a card or band pick up one path's colour. */
export const pathStyle = (path: string) => `--lens: var(--${path}); --lens-tint: var(--${path}-tint)`;
export const lensStyle = (lens: Lens) => pathStyle(lensColor[lens]);

export const longDate = (d: Date) => d.toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
