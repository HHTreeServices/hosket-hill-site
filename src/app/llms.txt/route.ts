import { commercialServices } from "@/data/commercial-services";
import { machinery } from "@/data/machinery";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { commercialHref, paths, projectHref, residentialHref, site } from "@/data/site";

// /llms.txt (llmstxt.org): a plain summary of the business and its key pages for AI
// assistants and answer engines, built from the same data as the pages and the sitemap,
// so new services and projects appear here automatically. Placeholder projects are left
// out. DRAFT wording, facts only from src/data. Prerendered at build.

const url = (path: string) => `${site.url}${path}`;
const list = (items: readonly string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(", ")} and ${items.at(-1)}` : (items[0] ?? "");

export function GET() {
  // Lower case mid-sentence, except brand names such as Unimog
  const owned = machinery
    .filter((m) => m.owned)
    .map((m) => (/^Unimog/.test(m.name) ? m.name : m.name.toLowerCase()));
  const realProjects = projects.filter((p) => !p.placeholder);

  const body = `# ${site.name}

> Tree surgeons based in ${site.base}, ${site.region}, with ${site.experience} of experience and our own fleet. Commercial tree work for councils, estates, farms and developers, and residential tree surgery for homes and gardens, across ${site.region}, the Lake District and the North West. 24/7 emergency call-outs.

- Phone and WhatsApp: ${site.phone} (${site.phoneTel})
- Email: ${site.email}
- Areas covered: ${list(site.areas)}, and further afield in ${list(site.northernAreas)}
- Our own machinery: ${list(owned)}, with cranes and cherry pickers brought in for larger jobs
- Rated ${site.googleRating} on Google
- Company: ${site.company.legalName}, registered in ${site.company.registeredIn}, company number ${site.company.number}

Quotes are free. The quickest way to get one is to call, send photos on WhatsApp, or use the form on the contact page.

## Commercial tree surgery

- [Commercial tree surgery](${url(paths.commercial)}): overview of our commercial services
${commercialServices
  .filter((s) => s.detail)
  .map((s) => `- [${s.title}](${url(commercialHref(s.slug))}): ${s.short}`)
  .join("\n")}

## Residential tree surgery

- [Residential tree surgery](${url(paths.residential)}): overview of our services for homes and gardens
${services
  .filter((s) => s.detail)
  .map((s) => `- [${s.title}](${url(residentialHref(s.slug))}): ${s.short}`)
  .join("\n")}

## Projects

- [All projects](${url(paths.projects)}): recent jobs with photos and video
${realProjects.map((p) => `- [${p.title}](${url(projectHref(p.slug))}): ${p.summary}`).join("\n")}

## About us

- [Contact and quotes](${url("/contact")}): phone, WhatsApp, email and the quote form
- [Machinery](${url("/machinery")}): the fleet we own and the kit we bring in
- [Reviews](${url("/reviews")}): what our customers say
- [About](${url("/about")}): who we are and the areas we cover

## Optional

- [Privacy policy](${url("/privacy-policy")})
- [Sitemap](${url("/sitemap.xml")})
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
