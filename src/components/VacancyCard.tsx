import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Briefcase } from "lucide-react";

export interface Vacancy {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
}

interface VacancyCardProps {
  vacancy: Vacancy;
  onApply: (vacancy: Vacancy) => void;
}

export const VacancyCard = ({ vacancy, onApply }: VacancyCardProps) => {
  const isSignedIn = !!localStorage.getItem("isSignedIn");

  const handleApplyClick = () => {
    if (!isSignedIn) {
      // Show sign in modal - this will be handled by parent component
      const event = new CustomEvent('showSignIn');
      window.dispatchEvent(event);
      return;
    }
    onApply(vacancy);
  };
  return (
    <Card className="group relative p-8 bg-card/80 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-700 hover:shadow-intense h-full flex flex-col overflow-hidden hover:scale-[1.02] hover:-translate-y-2">
      {/* Animated background gradient on hover */}
      <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-700" />
      
      <div className="relative flex-1">
        <div className="flex items-start justify-between mb-4">
          <div className="space-y-3">
            <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-500">
              {vacancy.title}
            </h3>
            <Badge className="bg-primary/20 text-primary-foreground border-primary/30 group-hover:bg-primary/30 transition-all duration-300">
              {vacancy.department}
            </Badge>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center text-muted-foreground group-hover:text-foreground transition-colors duration-300">
            <MapPin className="mr-2 h-4 w-4 group-hover:text-primary transition-colors" />
            <span>{vacancy.location}</span>
          </div>
          <div className="flex items-center text-muted-foreground group-hover:text-foreground transition-colors duration-300">
            <Briefcase className="mr-2 h-4 w-4 group-hover:text-primary transition-colors" />
            <span>{vacancy.type}</span>
          </div>
        </div>

        <p className="text-foreground/80 group-hover:text-foreground/90 mb-6 leading-relaxed transition-colors duration-300">
          {vacancy.description}
        </p>

        <div className="mb-6">
          <h4 className="font-semibold text-foreground mb-3">Requirements:</h4>
          <ul className="space-y-2">
            {vacancy.requirements.map((req, index) => (
              <li key={index} className="flex items-start text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">
                <span className="mr-2 text-primary">•</span>
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Button
        onClick={handleApplyClick}
        className="relative w-full bg-gradient-primary hover:shadow-glow transition-all duration-500 group-hover:scale-105 overflow-hidden"
      >
        <span className="relative z-10">Apply Now</span>
        <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
      </Button>
    </Card>
  );
};
