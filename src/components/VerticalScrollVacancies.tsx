import { useEffect, useRef, useState } from "react";
import { VacancyCard } from "./VacancyCard";
import { Button } from "@/components/ui/button";
import { ArrowDown, Loader2 } from "lucide-react";
import { vacancyService, Vacancy } from "@/services/vacancy";
import { useToast } from "@/components/ui/use-toast";

const ITEMS_PER_PAGE = 12;

interface VerticalScrollVacanciesProps {
  onShowSignIn: () => void;
}

export const VerticalScrollVacancies = ({ onShowSignIn }: VerticalScrollVacanciesProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { toast } = useToast();

  // Fetch vacancies from API
  useEffect(() => {
    const fetchVacancies = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await vacancyService.getVacancies();
        setVacancies(data);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to fetch vacancies';
        setError(errorMessage);
        toast({
          title: "Error",
          description: errorMessage,
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchVacancies();
  }, [toast]);

  // Listen for custom event to show sign in modal
  useEffect(() => {
    const handleShowSignIn = () => onShowSignIn();
    window.addEventListener('showSignIn', handleShowSignIn);
    return () => window.removeEventListener('showSignIn', handleShowSignIn);
  }, [onShowSignIn]);

  const filteredVacancies = vacancies.filter(
    (vacancy) =>
      vacancy.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vacancy.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vacancy.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredVacancies.length / ITEMS_PER_PAGE);

  const paginatedVacancies = filteredVacancies.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Scroll to top of section on page change
  useEffect(() => {
    if (sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [currentPage]);

  // Animate cards on scroll
  useEffect(() => {
    const animatedCards = new Set<number>();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = parseInt(entry.target.getAttribute("data-id") || "0");
          const index = parseInt(entry.target.getAttribute("data-index") || "0");

          if (entry.isIntersecting && !animatedCards.has(id)) {
            animatedCards.add(id);
            const element = entry.target as HTMLElement;

            element.classList.remove("opacity-0");
            if (index % 2 === 0) {
              element.classList.add("animate-slide-in-left");
            } else {
              element.classList.add("animate-slide-in-right");
            }

            observerRef.current?.unobserve(element);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -100px 0px",
      }
    );

    const cards = document.querySelectorAll(".vacancy-item");
    cards.forEach((card) => observerRef.current?.observe(card));

    return () => observerRef.current?.disconnect();
  }, [paginatedVacancies]);

  return (
    <>
      <section ref={sectionRef} id="vacancies" className="relative pt-8 sm:pt-12 md:pt-16 lg:pt-20 xl:pt-24 pb-16 sm:pb-24 md:pb-32 lg:pb-40 xl:pb-48 bg-black min-h-screen">
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-2xl border-l border-t border-white/20" />
          <div className="absolute inset-0 bg-white/10 backdrop-blur-md" style={{ mixBlendMode: 'overlay' }} />
        </div>

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Headline - Takes up most of the screen */}
          <div className="flex flex-col items-center justify-center flex-1 w-full space-y-8 sm:space-y-6 md:space-y-4 lg:space-y-0.5 mb-8 sm:mb-12 md:mb-16 lg:mb-20 xl:mb-24">
            <div className="overflow-hidden w-full text-center">
              <h1
                className={`text-[clamp(2.5rem,8vw,10rem)] sm:text-[clamp(3rem,9vw,10rem)] md:text-[clamp(3.5rem,10vw,10rem)] lg:text-[clamp(4rem,12vw,10rem)] font-black leading-[1.1] sm:leading-[1] md:leading-[0.95] lg:leading-[0.9] tracking-tighter text-foreground/20 animate-text-reveal`}
              >
                WHO SAYS
              </h1>
            </div>

            <div className="relative overflow-visible w-full text-center">
              <div className="absolute inset-0 bg-red-900/40 blur-[60px] sm:blur-[90px] lg:blur-[120px] rounded-3xl scale-110" />
              <h1
                className={`relative text-[clamp(2.5rem,8vw,10rem)] sm:text-[clamp(3rem,9vw,10rem)] md:text-[clamp(3.5rem,10vw,10rem)] lg:text-[clamp(4rem,12vw,10rem)] font-black leading-[1.1] sm:leading-[1] md:leading-[0.95] lg:leading-[0.9] tracking-tighter bg-gradient-text bg-clip-text text-transparent animate-text-reveal`}
                style={{ animationDelay: "0.2s" }}
              >
                OREL IT
              </h1>
            </div>

            <div className="overflow-hidden w-full text-center">
              <h1
                className={`text-[clamp(2.5rem,8vw,10rem)] sm:text-[clamp(3rem,9vw,10rem)] md:text-[clamp(3.5rem,10vw,10rem)] lg:text-[clamp(4rem,12vw,10rem)] font-black leading-[1.1] sm:leading-[1] md:leading-[0.95] lg:leading-[0.9] tracking-tighter text-foreground/10 animate-text-reveal`}
                style={{ animationDelay: "0.4s" }}
              >
                CAN'T BE
              </h1>
            </div>

            <div className="overflow-hidden w-full text-center">
              <h1
                className={`text-[clamp(2.5rem,8vw,10rem)] sm:text-[clamp(3rem,9vw,10rem)] md:text-[clamp(3.5rem,10vw,10rem)] lg:text-[clamp(4rem,12vw,10rem)] font-black leading-[1.1] sm:leading-[1] md:leading-[0.95] lg:leading-[0.9] tracking-tighter bg-gradient-primary bg-clip-text text-transparent animate-text-reveal`}
                style={{ animationDelay: "0.6s" }}
              >
                YOUR HOME
              </h1>
            </div>
          </div>

          {/* Subtext + Button - Fixed at bottom */}
          <div className="flex flex-col items-center space-y-4 sm:space-y-6 pb-8 sm:pb-12 text-center max-w-full mb-8 sm:mb-12 md:mb-16 lg:mb-20 xl:mb-24">
            <p
              className="text-muted-foreground text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl mb-8 sm:mb-10 md:mb-12 lg:mb-14 xl:mb-16 max-w-xs sm:max-w-sm md:max-w-xl lg:max-w-2xl xl:max-w-3xl mx-auto animate-slide-up"
              style={{ animationDelay: "0.2s" }}
            >
              Join our team of innovators, creators, and visionaries.
            </p>
            <Button
              onClick={() => document.getElementById("vacancies")?.scrollIntoView({ behavior: "smooth" })}
              size="lg"
              className="group bg-gradient-primary hover:shadow-intense transition-all duration-500 text-base sm:text-lg px-6 py-5 sm:px-8 sm:py-6 touch-manipulation mb-8 sm:mb-10 md:mb-12 lg:mb-14 xl:mb-16"
            >
              Explore Opportunities
              <ArrowDown className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-y-1 transition-transform" />
            </Button>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-black mb-2 sm:mb-4 md:mb-6 lg:mb-8 xl:mb-10 bg-gradient-text bg-clip-text text-transparent animate-fade-in-scale">
              Open Positions
            </h2>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
              <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
              <p className="text-muted-foreground text-xl">Loading vacancies...</p>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div className="text-center py-20 animate-fade-in">
              <p className="text-red-500 text-xl mb-4">Failed to load vacancies</p>
              <p className="text-muted-foreground">{error}</p>
              <Button
                onClick={() => window.location.reload()}
                className="mt-4 bg-gradient-primary"
              >
                Retry
              </Button>
            </div>
          )}

          {/* Vacancies Grid */}
          {!loading && !error && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6 md:gap-8 lg:gap-10 xl:gap-12 max-w-7xl mx-auto">
                {paginatedVacancies.map((vacancy, index) => (
                  <div
                    key={vacancy.id}
                    data-id={vacancy.id}
                    data-index={index}
                    className="vacancy-item opacity-0 transition-all duration-500"
                    style={{
                      minHeight: "500px",
                      transitionDelay: `${(index % 2) * 100}ms`,
                    }}
                  >
                    <VacancyCard
                      vacancy={vacancy}
                      isNew={false}
                    />
                  </div>
                ))}
              </div>

              {filteredVacancies.length === 0 && !loading && (
                <div className="text-center py-20 animate-fade-in">
                  <p className="text-muted-foreground text-xl">
                    No positions found matching your search.
                  </p>
                </div>
              )}
            </>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center mt-12 space-x-2">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
              >
                Prev
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-4 py-2 rounded transition ${page === currentPage
                    ? "bg-red-700 text-white"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                    }`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
