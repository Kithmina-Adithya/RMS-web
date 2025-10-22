import { useEffect, useRef, useState } from "react";
import { VacancyCard, Vacancy } from "./VacancyCard";
import { ApplicationModal } from "./ApplicationModal";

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
  }
];

export const HorizontalScrollVacancies = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedVacancy, setSelectedVacancy] = useState<Vacancy | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const cards = container.querySelectorAll(".vacancy-card");
      const containerRect = container.getBoundingClientRect();
      const containerCenter = containerRect.left + containerRect.width / 2;

      cards.forEach((card) => {
        const cardRect = card.getBoundingClientRect();
        const cardCenter = cardRect.left + cardRect.width / 2;
        const distance = Math.abs(containerCenter - cardCenter);
        const maxDistance = containerRect.width / 2;
        const scale = Math.max(0.8, 1 - (distance / maxDistance) * 0.2);
        const opacity = Math.max(0.5, 1 - (distance / maxDistance) * 0.5);
        const rotateY = ((cardCenter - containerCenter) / maxDistance) * 15;

        (card as HTMLElement).style.transform = `scale(${scale}) perspective(1000px) rotateY(${rotateY}deg)`;
        (card as HTMLElement).style.opacity = opacity.toString();
      });
    };

    container.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial call

    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <section id="vacancies" className="py-20 bg-background">
        <div className="container mx-auto px-6 mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Open Positions
          </h2>
          <p className="text-center text-muted-foreground text-lg">
            Scroll to explore opportunities
          </p>
        </div>

        <div
          ref={containerRef}
          className="overflow-x-auto overflow-y-visible pb-8 px-6 scroll-smooth"
          style={{ scrollbarWidth: "thin" }}
        >
          <div className="flex gap-8 w-max px-[calc(50vw-300px)]">
            {mockVacancies.map((vacancy) => (
              <div
                key={vacancy.id}
                className="vacancy-card w-[600px] transition-all duration-300"
              >
                <VacancyCard vacancy={vacancy} onApply={setSelectedVacancy} />
              </div>
            ))}
          </div>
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
