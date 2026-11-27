import FeaturesSection from "@/components/FeaturesSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import GoalsSection from "@/components/GoalsSection";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import InsightsSection from "@/components/InsightsSection";
import MarketSection from "@/components/MarketSection";
import PortfolioSection from "@/components/PortfolioSection";
import SecuritySection from "@/components/SecuritySection";
import TrustStats from "@/components/TrustStats";


export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070A0F] text-white">
      <div className="site-background" aria-hidden="true">
        <div className="grid-background" />
      </div>

      <Header />
      <HeroSection />
      <TrustStats />
      <FeaturesSection />
      <PortfolioSection />
      <MarketSection />
      <GoalsSection />
      <InsightsSection />
      <HowItWorks />
      <SecuritySection />
      <FinalCTA />
      <Footer />
    </main>
  );
}