import { defineAstroPaperConfig } from "./src/types/config";

/**
 * Single source of truth for site-wide settings.
 * `src/config.ts` reads this file and fills in defaults; `astro.config.ts`
 * uses `site.url` for canonical URLs, Open Graph, sitemap, RSS and robots.txt.
 */
export default defineAstroPaperConfig({
  site: {
    url: "https://primus027.github.io",
    title: "Farhan's Blog",
    description:
      "Biomedical, neuroscience and AI research · Technical projects · Writing on STEM and beyond",
    author: "Farhan Sadique",
    profile: "https://github.com/Primus027",
    ogImage: "default-og.jpg",
    lang: "en",
    timezone: "UTC",
    dir: "ltr",
  },
  posts: {
    perPage: 10,
    perIndex: 0,
    scheduledPostMargin: 15 * 60 * 1000,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: false,
    showBackButton: true,
    editPost: { enabled: false },
    search: false,
  },
  // `name` must match an SVG in src/assets/icons/socials/.
  socials: [
    {
      name: "mail",
      url: "mailto:2318027@bme.buet.ac.bd",
      linkTitle: "Email",
    },
    {
      name: "github",
      url: "https://github.com/Primus027",
      linkTitle: "GitHub",
    },
    {
      name: "linkedin",
      url: "https://www.linkedin.com/in/farhan-sadique-3b2293205",
      linkTitle: "LinkedIn",
    },
    // [TODO: Google Scholar] add src/assets/icons/socials/scholar.svg, then:
    // { name: "scholar", url: "https://scholar.google.com/citations?user=[TODO]", linkTitle: "Google Scholar" },
  ],
  shareLinks: [],
});
