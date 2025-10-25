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
            setAnimate(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, [animate]);

  return (
    <section
      ref={heroRef}
      className="relative flex flex-col items-center justify-center min-h-screen lg:min-h-[85vh] bg-black overflow-hidden"
    >
      {/* Animated background blobs - responsive sizes */}
      <div className="absolute inset-0 overflow-hidden will-change-transform">
        <div className="absolute top-1/4 left-1/4 w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] lg:w-[500px] lg:h-[500px] bg-primary/20 rounded-full blur-3xl animate-float will-change-transform" />
        <div
          className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] lg:w-[600px] lg:h-[600px] bg-accent/15 rounded-full blur-3xl animate-float will-change-transform"
          style={{ animationDelay: "2s" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] lg:w-[400px] lg:h-[400px] bg-primary-glow/10 rounded-full blur-3xl animate-glow-pulse will-change-transform" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 md:px-8 flex flex-col items-center justify-center h-screen lg:h-[85vh]">
        {/* Headline - Takes up most of the screen */}
        <div className="flex flex-col items-center justify-center flex-1 w-full space-y-8 sm:space-y-6 md:space-y-4 lg:space-y-0.5">
          <div className="overflow-hidden w-full text-center">
            <h1
              className={`parallax-element text-[clamp(2.5rem,8vw,10rem)] sm:text-[clamp(3rem,9vw,10rem)] md:text-[clamp(3.5rem,10vw,10rem)] lg:text-[clamp(4rem,12vw,10rem)] font-black leading-[1.1] sm:leading-[1] md:leading-[0.95] lg:leading-[0.9] tracking-tighter text-foreground/20 ${
                animate ? "animate-text-reveal" : ""
              }`}
            >
              WHO SAYS
            </h1>
          </div>

          <div className="relative overflow-visible w-full text-center">
            <div className="absolute inset-0 bg-red-900/40 blur-[60px] sm:blur-[90px] lg:blur-[120px] rounded-3xl scale-110" />
            <h1
              className={`relative parallax-element text-[clamp(2.5rem,8vw,10rem)] sm:text-[clamp(3rem,9vw,10rem)] md:text-[clamp(3.5rem,10vw,10rem)] lg:text-[clamp(4rem,12vw,10rem)] font-black leading-[1.1] sm:leading-[1] md:leading-[0.95] lg:leading-[0.9] tracking-tighter bg-gradient-text bg-clip-text text-transparent ${
                animate ? "animate-text-reveal" : ""
              }`}
              style={{ animationDelay: "0.2s" }}
            >
              OREL IT
            </h1>
          </div>

          <div className="overflow-hidden w-full text-center">
            <h1
              className={`parallax-element text-[clamp(2.5rem,8vw,10rem)] sm:text-[clamp(3rem,9vw,10rem)] md:text-[clamp(3.5rem,10vw,10rem)] lg:text-[clamp(4rem,12vw,10rem)] font-black leading-[1.1] sm:leading-[1] md:leading-[0.95] lg:leading-[0.9] tracking-tighter text-foreground/10 ${
                animate ? "animate-text-reveal" : ""
              }`}
              style={{ animationDelay: "0.4s" }}
            >
              CAN'T BE
            </h1>
          </div>

          <div className="overflow-hidden w-full text-center">
            <h1
              className={`parallax-element text-[clamp(2.5rem,8vw,10rem)] sm:text-[clamp(3rem,9vw,10rem)] md:text-[clamp(3.5rem,10vw,10rem)] lg:text-[clamp(4rem,12vw,10rem)] font-black leading-[1.1] sm:leading-[1] md:leading-[0.95] lg:leading-[0.9] tracking-tighter bg-gradient-primary bg-clip-text text-transparent ${
                animate ? "animate-text-reveal" : ""
              }`}
              style={{ animationDelay: "0.6s" }}
            >
              YOUR HOME
            </h1>
          </div>
        </div>

        {/* Subtext + Button - Fixed at bottom */}
        <div className="flex flex-col items-center space-y-4 sm:space-y-6 pb-8 sm:pb-12 text-center max-w-full">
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

        /* Ensure touch targets are accessible on mobile */
        @media (max-width: 640px) {
          .touch-manipulation {
            min-height: 44px;
            min-width: 44px;
          }
        }
      `}</style>
    </section>
  );
};
