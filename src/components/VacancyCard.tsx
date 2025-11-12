import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Briefcase, Sparkles } from "lucide-react";
import { Vacancy } from "@/services/vacancy";
import { useNavigate } from "react-router-dom";

interface VacancyCardProps {
  vacancy: Vacancy;
  isNew?: boolean;
}

export const VacancyCard = ({ vacancy, isNew = false }: VacancyCardProps) => {
  const navigate = useNavigate();
  const isSignedIn = !!localStorage.getItem("isSignedIn");

  const handleApplyClick = () => {
    if (!isSignedIn) {
      // Show sign in modal - this will be handled by parent component
      const event = new CustomEvent('showSignIn');
      window.dispatchEvent(event);
      return;
    }
    // Navigate to full details page
    navigate(`/vacancy/${vacancy.id}`);
  };

  // Truncate description to approximately 3 lines (about 150 characters)
  const truncatedDescription = vacancy.description.length > 150
    ? vacancy.description.substring(0, 150) + "..."
    : vacancy.description;

  // Show only first 3 requirements
  const displayedRequirements = vacancy.requirements.slice(0, 3);
  const hasMoreRequirements = vacancy.requirements.length > 3;

  return (
    <Card className="group relative p-4 sm:p-6 md:p-8 bg-card/50 backdrop-blur-sm border border-red-600 flex flex-col overflow-hidden hover:scale-[1.02] hover:-translate-y-2 transition-all duration-300 h-[500px]">
      {/* Animated background gradient on hover */}
      <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-700" />

      <div className="relative flex-1 flex flex-col">
        <div className="flex items-start justify-between mb-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-500 line-clamp-2">
                {vacancy.title}
              </h3>
              {isNew && (
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30 animate-pulse text-xs md:text-sm">
                  <Sparkles className="w-3 h-3 mr-1" />
                  New
                </Badge>
              )}
            </div>
            <Badge className="bg-primary/20 text-primary-foreground border-primary/30 group-hover:bg-primary/30 transition-all duration-300 text-xs md:text-sm">
              {vacancy.department}
            </Badge>
          </div>
        </div>

        <div className="space-y-3 mb-4">
          <div className="flex items-center text-muted-foreground group-hover:text-foreground transition-colors duration-300 text-sm md:text-base">
            <MapPin className="mr-2 h-4 w-4 group-hover:text-primary transition-colors flex-shrink-0" />
            <span className="truncate">{vacancy.location}</span>
          </div>
          <div className="flex items-center text-muted-foreground group-hover:text-foreground transition-colors duration-300 text-sm md:text-base">
            <Briefcase className="mr-2 h-4 w-4 group-hover:text-primary transition-colors flex-shrink-0" />
            <span className="truncate">{vacancy.type}</span>
          </div>
        </div>

        {/* Description with fade effect */}
        <div className="relative mb-4">
          <p className="text-foreground/80 group-hover:text-foreground/90 leading-relaxed transition-colors duration-300 text-sm md:text-base line-clamp-3">
            {truncatedDescription}
          </p>
          {vacancy.description.length > 150 && (
            <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-card/50 to-transparent pointer-events-none" />
          )}
        </div>

        {/* Requirements with limited display */}
        <div className="mb-4 flex-1">
          <h4 className="font-semibold text-foreground mb-2 text-sm md:text-base">Requirements:</h4>
          <ul className="space-y-1.5">
            {displayedRequirements.map((req, index) => (
              <li key={index} className="flex items-start text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300 text-sm md:text-base">
                <span className="mr-2 text-primary flex-shrink-0">•</span>
                <span className="line-clamp-1">{req}</span>
              </li>
            ))}
            {hasMoreRequirements && (
              <li className="text-primary text-sm italic">
                +{vacancy.requirements.length - 3} more requirements...
              </li>
            )}
          </ul>
        </div>
      </div>

      <Button
        onClick={handleApplyClick}
        className="relative w-full bg-gradient-primary hover:shadow-glow transition-all duration-500 group-hover:scale-105 overflow-hidden min-h-[44px] text-sm md:text-base mt-auto"
        aria-label={`Apply for ${vacancy.title} position`}
      >
        <span className="relative z-10">Apply Now</span>
        <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
      </Button>
    </Card>
  );
};
