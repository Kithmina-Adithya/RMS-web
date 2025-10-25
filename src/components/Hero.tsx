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
      className="relative flex flex-col items-center justify-center h-screen bg-black overflow-hidden"
    >
      {/* Video Background */}
      <video
        src="/src/assets/orel-video.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        title="Background Video"
      ></video>

      {/* Overlay to ensure text is readable */}
      <div className="absolute inset-0 bg-black/20 z-5"></div>

      {/* Animated background blobs - responsive sizes */}
      <div className="absolute inset-0 overflow-hidden will-change-transform z-10">
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 md:px-8 flex flex-col items-center justify-center h-screen">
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
