import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Header } from "./Header";
import video from "@/assets/orel-video.mp4";

interface HeroProps {
  onShowSignIn: () => void;
}

export const Hero = ({ onShowSignIn }: HeroProps) => {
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
      className="relative flex flex-col items-center justify-center h-[35vh] sm:h-screen bg-black"
    >
      {/* Video Background */}
      <div className="absolute top-0 left-0 w-full h-full">
        <video
          src={video}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover object-center z-0"
          title="Background Video"
        ></video>
      </div>

      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/20 z-5"></div>

      {/* Header on mobile */}
      <div className="absolute bottom-0 left-0 right-0 md:hidden z-20">
        <Header onShowSignIn={onShowSignIn} />
      </div>

      {/* Hero content wrapper */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 md:px-8 flex flex-col items-center justify-center h-full">
        {/* Invisible placeholder to ensure video visibility */}
        <div className="opacity-0">Placeholder</div>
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
