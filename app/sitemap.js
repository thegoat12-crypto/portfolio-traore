import { caseStudies } from "@/data/caseStudies";
import { siteUrl } from "@/lib/metadata";

export default function sitemap() {
  const paths = ["/", ...Object.entries(caseStudies).map(([slug, cs]) => `/${cs.kind}/${slug}`)];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
