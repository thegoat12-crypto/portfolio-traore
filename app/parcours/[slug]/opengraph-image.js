import { caseStudies } from "@/data/caseStudies";
import { caseStudyShareImage } from "@/lib/shareImage";

export { size, contentType } from "@/lib/shareImage";
export const alt = "Portfolio de Traoré Zié Mohamed Allassane Junior";

export function generateStaticParams() {
  return Object.entries(caseStudies)
    .filter(([, cs]) => cs.kind === "parcours")
    .map(([slug]) => ({ slug }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  return caseStudyShareImage(slug);
}
