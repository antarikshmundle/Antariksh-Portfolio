import type { MetadataRoute } from "next";
import { getProjectHref, projects } from "@/data/projects";
import { routes, siteConfig } from "@/data/site";

/*
 * Public, indexable pages only. /design-system and /experiments/kage are
 * internal and send noindex, so they are deliberately left out, as is the
 * /projects/agriverse redirect. No lastModified, changeFrequency or priority:
 * there is no reliable source for them, and guessed values would mislead.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [routes.home, routes.about, routes.projects, ...projects.map(({ slug }) => getProjectHref(slug))];
  return paths.map((path) => ({ url: new URL(path, siteConfig.url).toString() }));
}
