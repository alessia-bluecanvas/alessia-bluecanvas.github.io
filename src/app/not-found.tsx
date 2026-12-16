import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { NotFoundView } from "@/components/shared/NotFoundView";

export default function NotFound() {
  return (
    <div id="top" className="flex min-h-dvh flex-col bg-paper text-ink">
      <Navbar />
      <NotFoundView />
      <Footer />
    </div>
  );
}
