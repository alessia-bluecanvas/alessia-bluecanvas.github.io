import type { Metadata } from "next";
import { personalInfo } from "@/data/personal";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FullCvView } from "@/components/cv/FullCvView";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description: `Curriculum vitae completo di ${personalInfo.realName} (${personalInfo.studioName}), ${personalInfo.role}.`,
};

export default function CvPage() {
  return (
    <div id="top" className="min-h-dvh bg-paper text-ink">
      <Navbar />
      <FullCvView />
      <Footer />
    </div>
  );
}
