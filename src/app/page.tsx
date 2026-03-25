import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeatureSection from "@/components/FeatureSection";
import PricingSection from "@/components/PricingSection";
import WorkEverywhereSection from "@/components/WorkEverywhereSection";
import SponsorsSection from "@/components/SponsorsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import DataSecuritySection from "@/components/DataSecuritySection";
import AppsIntegrationSection from "@/components/AppsIntegrationSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeatureSection />
      <PricingSection />
      <WorkEverywhereSection />
      <DataSecuritySection />
      <SponsorsSection />
      <AppsIntegrationSection />
      <TestimonialsSection />
      <CtaSection />
      <Footer />
    </div>
  );
};

export default Index;
