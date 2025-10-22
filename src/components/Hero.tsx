import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  const scrollToVacancies = () => {
    document.getElementById("vacancies")?.scrollIntoView({ behavior: "smooth" });
  };

  // Smooth parallax using requestAnimationFrame
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (heroRef.current) {
            const scrolled = window.scrollY;
            const elements = heroRef.current.querySelectorAll(".parallax-element");
            elements.forEach((element, index) => {
              const speed = 0.1 + index * 0.05;
              (element as HTMLElement).style.transform = `translate3d(0, ${scrolled * speed}px, 0)`;
            });
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection observer to trigger animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimate(false); // reset
            setTimeout(() => setAnimate(true), 50); // trigger animations
          }
        });
      },
      { threshold: 0.5 }
    );

    if (heroRef.current) observer.observe(heroRef.current);
    return () => {
      if (heroRef.current) observer.unobserve(heroRef.current);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative flex flex-col items-center pt-0 bg-black overflow-hidden"  
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden will-change-transform">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl animate-float will-change-transform" />
        <div
          className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-accent/15 rounded-full blur-3xl animate-float will-change-transform"
          style={{ animationDelay: "2s" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary-glow/10 rounded-full blur-3xl animate-glow-pulse will-change-transform" />
      </div>

      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center space-y-6">
        {/* Headline */}
        <div className="flex flex-col items-center justify-center space-y-2 mb-6">
          <div className="overflow-hidden">
            <h1
              className={`parallax-element text-[clamp(4rem,12vw,10rem)] font-black leading-none tracking-tighter text-foreground/10 ${
                animate ? "animate-text-reveal" : ""
              }`}
            >
              WHO SAYS
            </h1>
          </div>

          <div className="relative overflow-visible">
            <div className="absolute inset-0 bg-red-900/40 blur-[120px] rounded-3xl scale-110" />
            <h1
              className={`relative parallax-element text-[clamp(4rem,12vw,10rem)] font-black leading-none tracking-tighter bg-gradient-text bg-clip-text text-transparent ${
                animate ? "animate-text-reveal" : ""
              }`}
              style={{ animationDelay: "0.2s" }}
            >
              OREL IT
            </h1>
          </div>

          <div className="overflow-hidden">
            <h1
              className={`parallax-element text-[clamp(4rem,12vw,10rem)] font-black leading-none tracking-tighter text-foreground/10 ${
                animate ? "animate-text-reveal" : ""
              }`}
              style={{ animationDelay: "0.4s" }}
            >
              CAN'T BE
            </h1>
          </div>

          <div className="overflow-hidden">
            <h1
              className={`parallax-element text-[clamp(4rem,12vw,10rem)] font-black leading-none tracking-tighter bg-gradient-primary bg-clip-text text-transparent ${
                animate ? "animate-text-reveal" : ""
              }`}
              style={{ animationDelay: "0.6s" }}
            >
              YOUR HOME
            </h1>
          </div>
        </div>

        {/* Subtext + Button */}
        <div className="flex flex-col items-center space-y-6 relative text-center">
          <p
            className={`text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed opacity-60 whitespace-pre-wrap overflow-hidden ${
              animate ? "animate-typing" : ""
            }`}
          >
            Join our team of innovators, creators, and visionaries.
          </p>

          <Button
            onClick={scrollToVacancies}
            size="lg"
            className="group bg-gradient-primary hover:shadow-intense transition-all duration-500 text-lg px-8 py-6"
          >
            Explore Opportunities
            <ArrowDown className="ml-2 group-hover:translate-y-1 transition-transform" />
          </Button>
        </div>
      </div>

      <style>{`
        @keyframes typing {
          from { width: 0; }
          to { width: 100%; }
        }
        .animate-typing {
          display: inline-block;
          white-space: nowrap;
          overflow: hidden;
          width: 0;
          animation: typing 5s steps(100, end) forwards;
        }
      `}</style>
    </section>
  );
};
