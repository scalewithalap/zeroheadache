import { Navbar } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Problems } from "@/components/landing/problems";
import { Services } from "@/components/landing/services";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Vibe44 } from "@/components/landing/vibe44-section";
import { Testimonials } from "@/components/landing/testimonials";
import { About } from "@/components/landing/about";
import { CTA } from "@/components/landing/cta";
import { Footer } from "@/components/landing/footer";
import { ScrollToTop } from "@/components/landing/scroll-to-top";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#ccff00] selection:text-black font-sans">
      <Navbar />
      <Hero />
      <Problems />
      <Services />
      <About />
      <HowItWorks />
      <Vibe44 />
      <Testimonials />
      <CTA />
      <Footer />
      <ScrollToTop />
    </div>
  );
}
