import { caseStudies } from "@/data/caseStudies";
import { profile } from "@/data/profile";

// URL publique du site (aperçus de partage, sitemap). NEXT_PUBLIC_SITE_URL la remplace si besoin.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || profile.siteUrl;

// Titre, description et aperçu de partage propres à chaque étude de cas.
export function caseStudyMetadata(slug) {
  const cs = caseStudies[slug];
  if (!cs) return {};
  const title = `${cs.fr.title} | Traoré Zié`;
  const { description } = cs.fr;
  const url = `/${cs.kind}/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", locale: "fr_FR", siteName: profile.name },
    twitter: { card: "summary_large_image", title, description },
  };
}
