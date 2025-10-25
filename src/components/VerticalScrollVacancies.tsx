import { useEffect, useRef, useState } from "react";
import { VacancyCard, Vacancy } from "./VacancyCard";
import { ApplicationModal } from "./ApplicationModal";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

const mockVacancies: Vacancy[] = [
  {
    id: 1,
    title: "Senior Full Stack Developer",
    department: "Engineering",
    location: "Remote / Hybrid",
    type: "Full-time",
    description:
      "We're looking for an experienced full-stack developer to join our core engineering team. You'll work on cutting-edge projects using modern technologies.",
    requirements: [
      "5+ years of experience with React and Node.js",
      "Strong understanding of system design and architecture",
      "Experience with cloud platforms (AWS, Azure, or GCP)",
      "Excellent communication and teamwork skills",
    ],
  },
  {
    id: 2,
    title: "UX/UI Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    description:
      "Join our design team to create beautiful and intuitive user experiences. You'll shape the visual identity and user flows of our products.",
    requirements: [
      "3+ years of experience in UX/UI design",
      "Proficiency in Figma and modern design tools",
      "Strong portfolio showcasing digital products",
      "Understanding of user research and testing methodologies",
    ],
  },
  {
    id: 3,
    title: "DevOps Engineer",
    department: "Infrastructure",
    location: "Hybrid",
    type: "Full-time",
    description:
      "Help us build and maintain robust infrastructure. You'll work with containerization, CI/CD pipelines, and cloud infrastructure.",
    requirements: [
      "4+ years of DevOps experience",
      "Expertise in Docker, Kubernetes, and Terraform",
      "Experience with monitoring and observability tools",
      "Strong scripting skills (Python, Bash, etc.)",
    ],
  },
  {
    id: 4,
    title: "Product Manager",
    department: "Product",
    location: "Remote / On-site",
    type: "Full-time",
    description:
      "Lead product strategy and execution. You'll work closely with engineering and design teams to deliver exceptional products.",
    requirements: [
      "3+ years of product management experience",
      "Strong analytical and problem-solving skills",
      "Experience with Agile methodologies",
      "Excellent stakeholder management abilities",
    ],
  },
  {
    id: 5,
    title: "Data Scientist",
    department: "Data & Analytics",
    location: "Remote",
    type: "Full-time",
    description:
      "Transform data into actionable insights. You'll build ML models and drive data-driven decision making across the organization.",
    requirements: [
      "PhD or Master's in relevant field",
      "Strong programming skills in Python and SQL",
      "Experience with ML frameworks (TensorFlow, PyTorch)",
      "Proven track record of deploying ML models to production",
    ],
  },
  {
    id: 6,
    title: "Frontend Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    description:
      "Build stunning user interfaces with modern web technologies. You'll create responsive and performant web applications.",
    requirements: [
      "3+ years of experience with React and TypeScript",
      "Strong CSS and design system knowledge",
      "Experience with state management solutions",
      "Passion for user experience and accessibility",
    ],
  },
  {
    id: 7,
    title: "Backend Developer",
    department: "Engineering",
    location: "Remote / Hybrid",
    type: "Full-time",
    description:
      "Develop scalable backend systems and APIs for our applications.",
    requirements: [
      "3+ years of experience with Node.js or Python",
      "Experience with databases and API design",
      "Knowledge of cloud deployment",
    ],
  },
  {
    id: 8,
    title: "QA Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    description: "Ensure high-quality releases through automated and manual testing.",
    requirements: [
      "2+ years of QA experience",
      "Experience with automated testing tools",
      "Attention to detail",
    ],
  },
  {
    id: 9,
    title: "Marketing Specialist",
    department: "Marketing",
    location: "Remote",
    type: "Full-time",
    description: "Create marketing campaigns and content for digital channels.",
    requirements: [
      "2+ years of marketing experience",
      "Strong communication skills",
      "Experience with social media and SEO",
    ],
  },
  {
    id: 10,
    title: "HR Manager",
    department: "Human Resources",
    location: "On-site",
    type: "Full-time",
    description: "Manage recruitment, onboarding, and employee engagement programs.",
    requirements: [
      "3+ years HR experience",
      "Knowledge of labor laws",
      "Excellent interpersonal skills",
    ],
  },
  {
    id: 11,
    title: "Customer Success Manager",
    department: "Support",
    location: "Remote",
    type: "Full-time",
    description: "Ensure clients are happy and achieve their goals with our products.",
    requirements: [
      "2+ years in customer success",
      "Strong communication skills",
      "Problem-solving abilities",
    ],
  },
  {
    id: 12,
    title: "Technical Writer",
    department: "Content",
    location: "Remote",
    type: "Full-time",
    description: "Write clear and engaging technical documentation for products.",
    requirements: [
      "3+ years experience in technical writing",
      "Excellent writing skills",
      "Ability to explain technical concepts clearly",
    ],
  },
  {
    id: 13,
    title: "UI Developer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    description: "Create high-quality UI components and maintain design system.",
    requirements: [
      "2+ years experience with HTML/CSS/JS",
      "Knowledge of React",
      "Attention to detail",
    ],
  },
  {
    id: 14,
    title: "Data Analyst",
    department: "Data & Analytics",
    location: "Remote",
    type: "Full-time",
    description: "Analyze business data and provide actionable insights.",
    requirements: [
      "2+ years of data analysis experience",
      "Proficiency in Excel, SQL, or Python",
      "Analytical mindset",
    ],
  },
];

const ITEMS_PER_PAGE = 12;

interface VerticalScrollVacanciesProps {
  onShowSignIn: () => void;
}

export const VerticalScrollVacancies = ({ onShowSignIn }: VerticalScrollVacanciesProps) => {
  const [selectedVacancy, setSelectedVacancy] = useState<Vacancy | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const sectionRef = useRef<HTMLElement>(null); // ref to scroll to top

  // Listen for custom event to show sign in modal
  useEffect(() => {
    const handleShowSignIn = () => onShowSignIn();
    window.addEventListener('showSignIn', handleShowSignIn);
    return () => window.removeEventListener('showSignIn', handleShowSignIn);
  }, [onShowSignIn]);

  const filteredVacancies = mockVacancies.filter(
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
                  onApply={setSelectedVacancy}
                  isNew={index < 3}
                />
              </div>
            ))}
          </div>

          {filteredVacancies.length === 0 && (
            <div className="text-center py-20 animate-fade-in">
              <p className="text-muted-foreground text-xl">
                No positions found matching your search.
              </p>
            </div>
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
                  className={`px-4 py-2 rounded transition ${
                    page === currentPage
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

      <ApplicationModal
        vacancy={selectedVacancy}
        isOpen={!!selectedVacancy}
        onClose={() => setSelectedVacancy(null)}
      />
    </>
  );
};
