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
  return (
    <Card className="p-8 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-card h-full flex flex-col">
      <div className="flex-1">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-2">{vacancy.title}</h3>
            <Badge className="bg-primary/20 text-primary-foreground border-primary/30">
              {vacancy.department}
            </Badge>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center text-muted-foreground">
            <MapPin className="mr-2 h-4 w-4" />
            <span>{vacancy.location}</span>
          </div>
          <div className="flex items-center text-muted-foreground">
            <Briefcase className="mr-2 h-4 w-4" />
            <span>{vacancy.type}</span>
          </div>
        </div>

        <p className="text-foreground/90 mb-6 leading-relaxed">{vacancy.description}</p>

        <div className="mb-6">
          <h4 className="font-semibold text-foreground mb-3">Requirements:</h4>
          <ul className="space-y-2">
            {vacancy.requirements.map((req, index) => (
              <li key={index} className="flex items-start text-muted-foreground">
                <span className="mr-2 text-primary">•</span>
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Button
        onClick={() => onApply(vacancy)}
        className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300"
      >
        Apply Now
      </Button>
    </Card>
  );
};
