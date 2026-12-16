import existing from "./posts.json";
import type { MarkdownInstance } from "astro";
import type { AstroComponentFactory } from "astro/runtime/server/index.js";

interface Metadata {
  title: string;
  description: string;
  date: string;
  draft?: boolean;
}

function entry(path: string, meta: Metadata, section: string) {
  const slug = path
    .split("/")
    .pop()!
    .replace(/\.(md|astro)$/, "");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))
    throw new Error("Use a lowercase, hyphenated filename for " + path);
  if (
    !meta.title ||
    !meta.description ||
    !/^\d{4}-\d{2}-\d{2}$/.test(meta.date) ||
    new Date(meta.date).toISOString().slice(0, 10) !== meta.date
  )
    throw new Error(
      "Missing title, description or valid YYYY-MM-DD date in " + path,
    );
  const date = new Date(meta.date)
    .toLocaleDateString("en-GB", {
      timeZone: "UTC",
      year: "numeric",
      month: "short",
      day: "2-digit",
    })
    .replace("Sept ", "Sep ");
  return {
    slug,
    title: meta.title,
    description: meta.description,
    date,
    url: "/" + section + "/" + slug + "/",
  };
}

const writing = import.meta.glob<
  MarkdownInstance<Metadata & { topic: string }>
>("./writing/*.md", { eager: true });
export const originals = Object.entries(writing)
  .filter(([, file]) => !file.frontmatter.draft)
  .map(([path, file]) => {
    const post = entry(path, file.frontmatter, "blog");
    if (!file.frontmatter.topic || file.frontmatter.topic === "All")
      throw new Error("Choose a topic for " + path);
    if (existing.some((p) => p.url === post.url))
      throw new Error("Duplicate post URL " + post.url);
    return {
      ...post,
      topic: file.frontmatter.topic,
      source: "Originals",
      Content: file.Content,
    };
  });
function newest(a: MetadataDate, b: MetadataDate) {
  return Date.parse(b.date) - Date.parse(a.date);
}
type MetadataDate = { date: string };
export const posts = [...originals, ...existing].sort(newest);
const utilities = import.meta.glob<{
  metadata: Metadata;
  default: AstroComponentFactory;
}>("./utilities/*.astro", { eager: true });
export const tools = Object.entries(utilities)
  .filter(([, file]) => !file.metadata.draft)
  .map(([path, file]) => ({
    ...entry(path, file.metadata, "tools"),
    Content: file.default,
  }))
  .sort(newest);
