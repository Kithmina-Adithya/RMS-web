import { useEffect, useRef, useState } from "react";
import { VacancyCard, Vacancy } from "./VacancyCard";
import { ApplicationModal } from "./ApplicationModal";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const mockVacancies: Vacancy[] = [
  {
    id: 1,
    title: "Senior Full Stack Developer",
    department: "Engineering",
    location: "Remote / Hybrid",
    type: "Full-time",
    description: "We're looking for an experienced full-stack developer to join our core engineering team. You'll work on cutting-edge projects using modern technologies.",
    requirements: [
      "5+ years of experience with React and Node.js",
      "Strong understanding of system design and architecture",
      "Experience with cloud platforms (AWS, Azure, or GCP)",
      "Excellent communication and teamwork skills"
    ]
  },
  {
    id: 2,
    title: "UX/UI Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    description: "Join our design team to create beautiful and intuitive user experiences. You'll shape the visual identity and user flows of our products.",
    requirements: [
      "3+ years of experience in UX/UI design",
      "Proficiency in Figma and modern design tools",
      "Strong portfolio showcasing digital products",
      "Understanding of user research and testing methodologies"
    ]
  },
  {
    id: 3,
    title: "DevOps Engineer",
    department: "Infrastructure",
    location: "Hybrid",
    type: "Full-time",
    description: "Help us build and maintain robust infrastructure. You'll work with containerization, CI/CD pipelines, and cloud infrastructure.",
    requirements: [
      "4+ years of DevOps experience",
      "Expertise in Docker, Kubernetes, and Terraform",
      "Experience with monitoring and observability tools",
      "Strong scripting skills (Python, Bash, etc.)"
    ]
  },
  {
    id: 4,
    title: "Product Manager",
    department: "Product",
    location: "Remote / On-site",
    type: "Full-time",
    description: "Lead product strategy and execution. You'll work closely with engineering and design teams to deliver exceptional products.",
    requirements: [
      "3+ years of product management experience",
      "Strong analytical and problem-solving skills",
      "Experience with Agile methodologies",
      "Excellent stakeholder management abilities"
    ]
  },
  {
    id: 5,
    title: "Data Scientist",
    department: "Data & Analytics",
    location: "Remote",
    type: "Full-time",
    description: "Transform data into actionable insights. You'll build ML models and drive data-driven decision making across the organization.",
    requirements: [
      "PhD or Master's in relevant field",
      "Strong programming skills in Python and SQL",
      "Experience with ML frameworks (TensorFlow, PyTorch)",
      "Proven track record of deploying ML models to production"
    ]
  },
  {
    id: 6,
    title: "Frontend Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    description: "Build stunning user interfaces with modern web technologies. You'll create responsive and performant web applications.",
    requirements: [
      "3+ years of experience with React and TypeScript",
      "Strong CSS and design system knowledge",
      "Experience with state management solutions",
      "Passion for user experience and accessibility"
    ]
  }
];

export const VerticalScrollVacancies = () => {
  const [selectedVacancy, setSelectedVacancy] = useState<Vacancy | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);
  const lastScrollY = useRef(0);

  const filteredVacancies = mockVacancies.filter(
    (vacancy) =>
      vacancy.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vacancy.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vacancy.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = parseInt(entry.target.getAttribute("data-id") || "0");
          const currentScrollY = window.scrollY;
          const scrollingDown = currentScrollY > lastScrollY.current;
          lastScrollY.current = currentScrollY;

          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;
            
            // Add visible class
            setVisibleCards((prev) => new Set(prev).add(id));
            
            // Apply animation based on scroll direction
            if (scrollingDown) {
              element.classList.remove("animate-slide-in-left");
              element.classList.add("animate-slide-in-right");
            } else {
              element.classList.remove("animate-slide-in-right");
              element.classList.add("animate-slide-in-left");
            }
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -10% 0px",
      }
    );

    // Observe all vacancy cards
    const cards = document.querySelectorAll(".vacancy-item");
    cards.forEach((card) => observerRef.current?.observe(card));

    return () => {
      observerRef.current?.disconnect();
    };
  }, [filteredVacancies]);

  return (
    <>
      <section id="vacancies" className="py-20 bg-background min-h-screen">
        <div className="container mx-auto px-6">
          <div className="mb-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              Open Positions
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Find your next career opportunity
            </p>

            {/* Search Bar */}
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                type="text"
                placeholder="Search positions, departments, locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-secondary border-border h-12 text-foreground"
              />
            </div>
          </div>

          {/* Vacancy Grid - 2 cards per row */}
          <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {filteredVacancies.map((vacancy, index) => (
              <div
                key={vacancy.id}
                data-id={vacancy.id}
                className="vacancy-item opacity-0"
                style={{
                  minHeight: "500px",
                }}
              >
                <VacancyCard vacancy={vacancy} onApply={setSelectedVacancy} />
              </div>
            ))}
          </div>

          {filteredVacancies.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">
                No positions found matching your search.
              </p>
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
