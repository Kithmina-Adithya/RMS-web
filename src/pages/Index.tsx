import { useEffect } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { VerticalScrollVacancies } from "@/components/VerticalScrollVacancies";
import Footer from "@/components/Footer";

const Index = () => {
  // ✅ Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header isSignedIn={false} onShowSignIn={function (): void {
        throw new Error("Function not implemented.");
      } } />
      <div className="pt-20 flex-grow">
        <Hero />
        <VerticalScrollVacancies />
      </div>
      {/* ✅ Footer stays at the bottom */}
      <Footer />
    </div>
  );
};

export default Index;
