import { defineCollection, type SchemaContext } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";

export const BLOG_PATH = "src/content/posts";

const posts = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
    z.object({
      author: z.string().default(config.site.author),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      title: z.string(),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["others"]),
      ogImage: image().or(z.string()).optional(),
      description: z.string(),
      canonicalURL: z.string().optional(),
      hideEditPost: z.boolean().optional(),
      timezone: z.string().optional(),
    }),
});

/**
 * Research & Projects entries: one Markdown file per entry, frontmatter only.
 * Files starting with "_" are ignored (handy for templates).
 */
const entrySchema = ({ image }: SchemaContext) =>
  z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    links: z
      .object({
        code: z.url().optional(),
        paper: z.url().optional(),
        demo: z.url().optional(),
      })
      .default({}),
    thumbnail: image().optional(),
    draft: z.boolean().optional(),
  });

const research = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/research" }),
  schema: entrySchema,
});

const projects = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/projects" }),
  schema: entrySchema,
});

export const collections = { posts, research, projects };
