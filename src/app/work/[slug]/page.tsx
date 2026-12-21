import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudyBySlug } from "@/data/case-studies";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CaseStudyLayout } from "@/components/work/CaseStudyLayout";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return {
      title: "Caso studio non trovato",
    };
  }

  return {
    title: `${study.title} — ${study.category}`,
    description: study.problemSummary,
    openGraph: {
      title: `${study.title} — Blue Canvas Design`,
      description: study.subtitle,
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  return (
    <div id="top" className="min-h-dvh bg-paper text-ink">
      <Navbar />
      <main id="main-content">
        <CaseStudyLayout slug={study.slug} />
      </main>
      <Footer />
    </div>
  );
}
