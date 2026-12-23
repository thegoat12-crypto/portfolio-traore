import { notFound } from "next/navigation";
import CaseStudy from "@/components/sections/CaseStudy";
import { caseStudies } from "@/data/caseStudies";
import { caseStudyMetadata } from "@/lib/metadata";

const KIND = "parcours";

export function generateStaticParams() {
  return Object.entries(caseStudies)
    .filter(([, cs]) => cs.kind === KIND)
    .map(([slug]) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return caseStudyMetadata(slug);
}

export default async function Page({ params }) {
  const { slug } = await params;
  const cs = caseStudies[slug];
  if (!cs || cs.kind !== KIND) notFound();
  return <CaseStudy slug={slug} />;
}
