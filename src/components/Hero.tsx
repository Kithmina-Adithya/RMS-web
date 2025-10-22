import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { useEffect, useRef } from "react";

export const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  
  const scrollToVacancies = () => {
    document.getElementById("vacancies")?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrolled = window.scrollY;
        const elements = heroRef.current.querySelectorAll('.parallax-element');
        elements.forEach((element, index) => {
          const speed = 0.3 + (index * 0.1);
          (element as HTMLElement).style.transform = `translateY(${scrolled * speed}px)`;
        });
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-accent/15 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary-glow/10 rounded-full blur-3xl animate-glow-pulse" />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        {/* Large Typography - Qode Style */}
        <div className="flex flex-col items-center justify-center space-y-2 mb-16">
          <div className="overflow-hidden">
            <h1 className="parallax-element text-[clamp(4rem,15vw,12rem)] font-black leading-none tracking-tighter text-foreground/10 animate-text-reveal">
              WHO SAYS
            </h1>
          </div>
          <div className="overflow-hidden">
            <h1 className="parallax-element text-[clamp(4rem,15vw,12rem)] font-black leading-none tracking-tighter bg-gradient-text bg-clip-text text-transparent text-shadow-glow animate-text-reveal" style={{ animationDelay: "0.2s" }}>
              OREL IT
            </h1>
          </div>
          <div className="overflow-hidden">
            <h1 className="parallax-element text-[clamp(4rem,15vw,12rem)] font-black leading-none tracking-tighter text-foreground/10 animate-text-reveal" style={{ animationDelay: "0.4s" }}>
              CAN'T BE
            </h1>
          </div>
          <div className="overflow-hidden">
            <h1 className="parallax-element text-[clamp(4rem,15vw,12rem)] font-black leading-none tracking-tighter bg-gradient-primary bg-clip-text text-transparent animate-text-reveal" style={{ animationDelay: "0.6s" }}>
              YOUR HOME
            </h1>
          </div>
        </div>

        <div className="text-center space-y-8 animate-fade-in" style={{ animationDelay: "1s" }}>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Join our team of innovators, creators, and visionaries. We're building the future of technology together.
          </p>
          
          <Button
            onClick={scrollToVacancies}
            size="lg"
            className="group bg-gradient-primary hover:shadow-intense transition-all duration-500 text-lg px-8 py-6 h-auto"
          >
            Explore Opportunities
            <ArrowDown className="ml-2 group-hover:translate-y-1 transition-transform" />
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <span className="text-muted-foreground text-sm uppercase tracking-wider">Scroll</span>
          <ArrowDown className="text-primary" size={24} />
        </div>
      </div>
    </section>
  );
};
