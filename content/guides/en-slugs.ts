/**
 * English guide slugs, served at the root (/<slug> → /en/<slug>). Read by next.config.ts,
 * so this file must stay free of path aliases and React.
 */
import { en } from "./en";

export const EN_GUIDE_SLUGS: string[] = [en.ui.hub.slug, ...en.guides.map((g) => g.slug)];
