import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { VerticalScrollVacancies } from "@/components/VerticalScrollVacancies";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="pt-20 flex-grow">
        <Hero />
        <VerticalScrollVacancies />
      </div>
      {/* ✅ Footer at the bottom */}
      <Footer />
    </div>
  );
};

export default Index;
