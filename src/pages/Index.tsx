import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import VideoSection from "@/components/sections/VideoSection";
import WhyNeedSection from "@/components/sections/WhyNeedSection";
import ProblemSection from "@/components/sections/ProblemSection";
import SolutionSection from "@/components/sections/SolutionSection";
import ProcessSection from "@/components/sections/ProcessSection";
import ContactFormSection from "@/components/sections/ContactFormSection";

const Index = () => {
  return (
    <div className="min-h-screen" dir="rtl">
      <Header />
      <main>
        <HeroSection />
        <VideoSection />
        <WhyNeedSection />
        <ProblemSection />
        <SolutionSection />
        <ProcessSection />
        <ContactFormSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
