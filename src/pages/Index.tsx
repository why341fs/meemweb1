import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SolutionsGrid from "@/components/SolutionsGrid";
import FeaturesSection from "@/components/FeaturesSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <SolutionsGrid />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
