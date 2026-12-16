# Mohit Bisht

Static Astro portfolio. Use Node 22.12+ or Node 24. Run `npm ci`, then `npm run dev`. Use `npm run build` and `npm run preview` for a production check. Edit projects and experience in src/pages/index.astro.

## Publishing

- To publish here, copy `src/writing/template.md` to a new file such as `src/writing/testing-ai-patches.md`. Edit its title, description, quoted YYYY-MM-DD date, topic and Markdown. New topics become filter buttons automatically.
- For a tool, copy `src/utilities/template.astro` to a new file such as `src/utilities/json-viewer.astro`. Fill in the metadata and build the interface in the component. Keep browser code free of API keys.
- Use lowercase hyphenated filenames. Set `draft: false` when ready, run `npm run build` and deploy. The filename determines the URL under /blog/ or /tools/. A draft flag hides the entry from public pages, but files in public/ and a public source repository remain accessible.
- The Tools page, homepage section and navigation links appear automatically when the first tool is published. The site publishes the newest four articles and three tools on the homepage. The full listings, individual pages and sitemap update at build time. Set SITE_URL for sitemap links.
- For an external Medium or DEV post, add its details in `src/posts.json`. The original Hashnode archive lives in `src/archive.json`.

## Cloudflare Pages

Connect the repository, choose main, use the repository root, build with `npm run build` and publish `dist`. Set NODE_VERSION to 24. No server adapter or paid service is required.

Set SITE_URL to the full public HTTPS origin of the preferred production domain and rebuild when the domain changes. Otherwise the build uses CF_PAGES_URL, which can point to a deployment-specific URL. Local builds without either variable omit the canonical and leave the sitemap empty. Verify the canonical and /sitemap.xml before submission.

In Google Search Console, verify your domain using the DNS record provided by Google, submit sitemap.xml and inspect the home URL. Search indexing and rankings are up to Google. The blog includes local articles and links to external publications. The sitemap lists all public pages and archived posts. The robots.txt file points to it when a site URL is configured.

The build generates /llms.txt and /llm.txt from published entries, plus structured data for pages and posts. Check the live domain with Google’s Rich Results Test and URL Inspection after deployment. These files do not guarantee inclusion in search or AI answers.

## Writing ideas

- How GitStack turns GitHub activity into contributor charts. Include a sample API response, your Go aggregation code, and a limitation you found.
- How I debugged a failed Docker deployment. Show a sanitized log, the failing health check and the rollback sequence from a real test.
- From a photo to pixel art in TypeScript. Show the same input at three grid sizes and explain the palette tradeoff.

Give each original article its own Astro page with a unique title, description, canonical and sitemap entry. Link back from the relevant project. For a future SaaS release, document who uses it, the task it solves, a working demo and observed results. Publish only metrics you can substantiate.

## Keeping the portfolio current

The contribution calendar uses a dated snapshot in src/activity.json from the public GitHub calendar for Mohiit70. Counts start on Sunday and run in calendar order. Refresh the date range and counts together. Project images in public/preview come from the corresponding project repositories. GitStack uses an API overview.

Posts use a topic of AI, Engineering, Cloud, or Personal.
