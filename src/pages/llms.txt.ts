import { profile } from "../profile";
import type { APIRoute } from "astro";
import { posts, tools } from "../library";

export const GET: APIRoute = ({ site }) => {
  const link = (title: string, path: string, summary: string) =>
    `- [${title}](${site ? new URL(path, site).href : path}): ${summary}`;
  const lines = [
    "# " + profile.name + " — " + profile.role,
    "",
    "> " + profile.summary,
    "",
    "## Portfolio",
    link("Homepage", "/", "Mohit Bisht’s software engineering portfolio."),
    link(
      "Cloud-native engineering",
      "/#experience",
      "Go and Docker contributions through CNCF Zero to Merge, including issue triage and pull request reviews.",
    ),
    "",
    link(
      "About Mohit",
      "/about/",
      "Background, developer education, and scholarships.",
    ),
    link(
      "Selected projects",
      "/#projects",
      "AI debugging, GitHub analytics, file storage, and pixel art.",
    ),
    link(
      "Experience",
      "/#experience",
      "Engineering, product, and open-source roles.",
    ),
    link(
      "Skills and stack",
      "/#skills",
      "Languages, frameworks, cloud infrastructure, and coding agents.",
    ),
    link(
      "Agent workflow",
      "/#workflow",
      "Compare three ways to reconstruct streamed AI responses using local regression tests.",
    ),
    link("Contact", "/contact/", "Engineering roles and collaborations."),
    "",
    ...(tools.length
      ? [
          "## Tools",
          "",
          link(
            "Tools directory",
            "/tools/",
            "Developer utilities by Mohit Bisht.",
          ),
          ...tools.map((tool) => link(tool.title, tool.url, tool.description)),
          "",
        ]
      : []),
    "## Writing",
    "",
    link(
      "Blog",
      "/blog/",
      "Engineering articles grouped by publication and topic.",
    ),
    ...posts
      .filter((p) => p.url.startsWith("/"))
      .map((p) => link(p.title, p.url, p.topic + " · " + p.date)),
    "",
    "## Optional",
    "",
    ...posts
      .filter((p) => p.url.startsWith("https://"))
      .map((p) => link(p.title, p.url, p.source + " · " + p.date)),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
