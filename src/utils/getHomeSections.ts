import { getCollection } from "astro:content";
import { getSortedPosts } from "./getSortedPosts";

/**
 * Data for the homepage tabs. A tab with no entries is hidden
 * (both the section and its nav link). "Home" is always shown.
 */
export async function getHomeSections() {
  const byDateDesc = <T extends { data: { date: Date } }>(a: T, b: T) =>
    b.data.date.getTime() - a.data.date.getTime();

  const research = (await getCollection("research", e => !e.data.draft)).sort(
    byDateDesc
  );
  const projects = (await getCollection("projects", e => !e.data.draft)).sort(
    byDateDesc
  );
  const posts = getSortedPosts(await getCollection("posts"));

  const tabs = [
    { id: "home", label: "Home", show: true },
    { id: "research", label: "Research", show: research.length > 0 },
    { id: "projects", label: "Projects", show: projects.length > 0 },
    { id: "blog", label: "Blog", show: posts.length > 0 },
  ].filter(t => t.show);

  return { research, projects, posts, tabs };
}
