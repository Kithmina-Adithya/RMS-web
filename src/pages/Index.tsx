import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { VerticalScrollVacancies } from "@/components/VerticalScrollVacancies";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-20">
        <Hero />
        <VerticalScrollVacancies />
      </div>
    </div>
  );
};

export default Index;
