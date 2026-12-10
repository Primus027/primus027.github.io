/**
 * Resolved configuration used throughout the codebase.
 * Edit `astro-paper.config.ts` (project root) instead of this file.
 */
import userConfig from "@/astro-paper.config";
import type { ResolvedAstroPaperConfig } from "./types/config";
import { PUBLIC_GOOGLE_SITE_VERIFICATION } from "astro:env/client";

const { site, posts, features } = userConfig;

const config: ResolvedAstroPaperConfig = {
  site: {
    url: site.url,
    title: site.title,
    description: site.description,
    author: site.author,
    profile: site.profile,
    ogImage: site.ogImage ?? "default-og.jpg",
    lang: site.lang ?? "en",
    timezone: site.timezone ?? "UTC",
    dir: site.dir ?? "ltr",
    googleVerification:
      site.googleVerification ?? PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  posts: {
    perPage: posts?.perPage ?? 4,
    perIndex: posts?.perIndex ?? 4,
    scheduledPostMargin: posts?.scheduledPostMargin ?? 15 * 60 * 1000,
  },
  features: {
    lightAndDarkMode: features?.lightAndDarkMode ?? true,
    dynamicOgImage: features?.dynamicOgImage ?? true,
    showArchives: features?.showArchives ?? true,
    showBackButton: features?.showBackButton ?? true,
    editPost: features?.editPost ?? { enabled: false },
    search: features?.search ?? false,
  },
  socials: userConfig.socials ?? [],
  shareLinks: userConfig.shareLinks ?? [],
};

export default config;
