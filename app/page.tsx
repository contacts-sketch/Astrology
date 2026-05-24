import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import AstrologersCarousel from "@/components/home/AstrologersCarousel";
import AIReportPreview from "@/components/home/AIReportPreview";
import HowItWorks from "@/components/home/HowItWorks";
import Testimonials from "@/components/home/Testimonials";
import PricingSection from "@/components/home/PricingSection";
import BlogPreview from "@/components/home/BlogPreview";
import FAQ from "@/components/home/FAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <AstrologersCarousel />
      <AIReportPreview />
      <HowItWorks />
      <Testimonials />
      <PricingSection />
      <BlogPreview />
      <FAQ />
    </>
  );
}
