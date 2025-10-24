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
          if (entry.isIntersecting && !animate) {
            setAnimate(true); // play animation once
            observer.unobserve(entry.target); // stop observing after first trigger
          }
        });
      },
      { threshold: 0.5 }
    );

    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, [animate]);

  return (
    <section
      ref={heroRef}
      className="relative flex flex-col items-center justify-center min-h-[90vh] sm:min-h-[85vh] md:min-h-[80vh] lg:min-h-[75vh] xl:min-h-[70vh] pt-0 bg-black overflow-hidden"
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden will-change-transform">
        <div className="absolute top-1/4 left-1/4 w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px] xl:w-[600px] xl:h-[600px] bg-primary/20 rounded-full blur-3xl animate-float will-change-transform" />
        <div
          className="absolute bottom-1/4 right-1/4 w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] md:w-[450px] md:h-[450px] lg:w-[550px] lg:h-[550px] xl:w-[650px] xl:h-[650px] bg-accent/15 rounded-full blur-3xl animate-float will-change-transform"
          style={{ animationDelay: "2s" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150px] h-[150px] sm:w-[200px] sm:h-[200px] md:w-[300px] md:h-[300px] lg:w-[350px] lg:h-[350px] xl:w-[400px] xl:h-[400px] bg-primary-glow/10 rounded-full blur-3xl animate-glow-pulse will-change-transform" />
        {/* Additional mobile-only background elements */}
        <div className="absolute top-1/3 right-1/3 w-[120px] h-[120px] sm:w-[150px] sm:h-[150px] md:w-[180px] md:h-[180px] bg-red-500/10 rounded-full blur-2xl animate-float md:hidden" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-1/3 left-1/3 w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] md:w-[140px] md:h-[140px] bg-accent/20 rounded-full blur-2xl animate-float md:hidden" style={{ animationDelay: "3s" }} />
      </div>

      <div className="relative z-10 container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 flex flex-col items-center space-y-0.5 sm:space-y-1 md:space-y-2 lg:space-y-3 xl:space-y-4 py-2 sm:py-4 md:py-6 lg:py-8 xl:py-10">
        {/* Headline */}
        <div className="flex flex-col items-center justify-center space-y-0.5 sm:space-y-1 md:space-y-1.5 lg:space-y-2 mb-2 sm:mb-3 md:mb-4 lg:mb-6">
          <div className="overflow-hidden">
            <h1
              className={`parallax-element text-[clamp(2.5rem,10vw,4rem)] sm:text-[clamp(3rem,11vw,5rem)] md:text-[clamp(4rem,12vw,6rem)] lg:text-[clamp(5rem,14vw,8rem)] xl:text-[clamp(5rem,15vw,10rem)] font-black leading-none tracking-tighter text-foreground/20 ${
                animate ? "animate-text-reveal" : ""
              }`}
            >
              WHO SAYS
            </h1>
          </div>

          <div className="relative overflow-visible">
            <div className="absolute inset-0 bg-red-900/40 blur-[20px] sm:blur-[30px] md:blur-[40px] lg:blur-[80px] xl:blur-[120px] rounded-3xl scale-110" />
            <h1
              className={`relative parallax-element text-[clamp(2.5rem,10vw,4rem)] sm:text-[clamp(3rem,11vw,5rem)] md:text-[clamp(4rem,12vw,6rem)] lg:text-[clamp(5rem,14vw,8rem)] xl:text-[clamp(5rem,15vw,10rem)] font-black leading-none tracking-tighter bg-gradient-text bg-clip-text text-transparent ${
                animate ? "animate-text-reveal" : ""
              }`}
              style={{ animationDelay: "0.2s" }}
            >
              OREL IT
            </h1>
          </div>

          <div className="overflow-hidden">
            <h1
              className={`parallax-element text-[clamp(2.5rem,10vw,4rem)] sm:text-[clamp(3rem,11vw,5rem)] md:text-[clamp(4rem,12vw,6rem)] lg:text-[clamp(5rem,14vw,8rem)] xl:text-[clamp(5rem,15vw,10rem)] font-black leading-none tracking-tighter text-foreground/10 ${
                animate ? "animate-text-reveal" : ""
              }`}
              style={{ animationDelay: "0.4s" }}
            >
              CAN'T BE
            </h1>
          </div>

          <div className="overflow-hidden">
            <h1
              className={`parallax-element text-[clamp(2.5rem,10vw,4rem)] sm:text-[clamp(3rem,11vw,5rem)] md:text-[clamp(4rem,12vw,6rem)] lg:text-[clamp(5rem,14vw,8rem)] xl:text-[clamp(5rem,15vw,10rem)] font-black leading-none tracking-tighter bg-gradient-primary bg-clip-text text-transparent ${
                animate ? "animate-text-reveal" : ""
              }`}
              style={{ animationDelay: "0.6s" }}
            >
              YOUR HOME
            </h1>
          </div>
        </div>

        {/* Subtext + Button */}
        <div className="flex flex-col items-center space-y-1 sm:space-y-2 md:space-y-3 lg:space-y-4 xl:space-y-6 relative text-center">
          <p
            className={`text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-muted-foreground max-w-xs sm:max-w-sm md:max-w-xl lg:max-w-2xl xl:max-w-3xl leading-relaxed opacity-60 whitespace-pre-wrap overflow-hidden ${
              animate ? "animate-typing" : ""
            }`}
          >
            Join our team of innovators, creators, and visionaries.
          </p>

          <Button
            onClick={scrollToVacancies}
            size="lg"
            className="group bg-gradient-primary hover:shadow-intense transition-all duration-500 text-sm sm:text-base md:text-lg px-4 sm:px-6 md:px-8 py-3 sm:py-4 md:py-6"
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
