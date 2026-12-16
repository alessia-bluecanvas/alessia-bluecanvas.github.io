import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/hero/HeroSection";
import { AboutBentoGrid } from "@/components/about/AboutBentoGrid";
import { DoubleDiamond } from "@/components/process/DoubleDiamond";
import { SelectedWork } from "@/components/work/SelectedWork";
import { BehanceGallery } from "@/components/playground/BehanceGallery";
import { OrderChaosExperiment } from "@/components/experiment/OrderChaosExperiment";
import { ResumeSection } from "@/components/cv/ResumeSection";
import { ContactSection } from "@/components/contact/ContactSection";

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-paper text-ink">
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutBentoGrid />
        <DoubleDiamond />
        <SelectedWork />
        <BehanceGallery />
        <OrderChaosExperiment />
        <ResumeSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
