import { portfolio } from "../../app/data/portfolio";

const pages = [
  { path: "/", priority: "1.0" },
  { path: "/projects", priority: "0.8" },
  { path: "/about", priority: "0.8" },
  { path: "/contacts", priority: "0.6" },
];

export default defineEventHandler((event) => {
  const siteUrl = portfolio.website.href;
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = pages
    .map(
      ({ path, priority }) =>
        `  <url><loc>${siteUrl}${path}</loc><lastmod>${lastmod}</lastmod><priority>${priority}</priority></url>`
    )
    .join("\n");

  setHeader(event, "content-type", "application/xml; charset=utf-8");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
});
