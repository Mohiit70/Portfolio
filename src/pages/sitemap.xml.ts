import { posts, tools } from "../library";
export function GET({ site }) {
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      (site
        ? [
            "/",
            "/blog/",
            ...(tools.length ? ["/tools/"] : []),
            "/about/",
            "/contact/",
            "/privacy/",
            "/terms/",
            ...tools.map((tool) => tool.url),
            ...posts
              .map((post) => post.url)
              .filter((url) => url.startsWith("/blog/")),
          ]
            .map(
              (path) =>
                "<url><loc>" + new URL(path, site).href + "</loc></url>",
            )
            .join("")
        : "") +
      "</urlset>",
    { headers: { "Content-Type": "application/xml" } },
  );
}
