import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SolutionsGrid from "@/components/SolutionsGrid";
import FeaturesSection from "@/components/FeaturesSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background pt-20">
      <Navbar />
      <Hero />
      <SolutionsGrid />
      <FeaturesSection />
      <Footer />
    </div>
  );
};

export default Index;
