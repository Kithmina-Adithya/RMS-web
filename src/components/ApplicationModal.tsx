import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { Upload, FileText, X, Loader2 } from "lucide-react";
import { Vacancy } from "@/services/vacancy";
import { applicationService } from "@/services/application";
import { authService } from "@/services/auth";

interface ApplicationModalProps {
  vacancy: Vacancy | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ApplicationModal = ({ vacancy, isOpen, onClose }: ApplicationModalProps) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    coverLetter: "",
  });
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [coverLetterFile, setCoverLetterFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const file = e.dataTransfer.files[0];
    if (file && file.type === "application/pdf") {
      setCvFile(file);
    } else {
      toast({
        title: "Invalid file type",
        description: "Please upload a PDF file",
        variant: "destructive",
      });
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === "application/pdf") {
      setCvFile(file);
    } else {
      toast({
        title: "Invalid file type",
        description: "Please upload a PDF file",
        variant: "destructive",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!cvFile) {
      toast({
        title: "CV Required",
        description: "Please upload your CV to continue",
        variant: "destructive",
      });
      return;
    }

    if (!vacancy) {
      toast({
        title: "Error",
        description: "Vacancy information is missing",
        variant: "destructive",
      });
      return;
    }

    const currentUser = authService.getCurrentUser();
    if (!currentUser || !currentUser.candidate_id) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to submit your application",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await applicationService.submitApplication(
        vacancy.id,
        cvFile,
        coverLetterFile || undefined
      );

      toast({
        title: "Application Submitted!",
        description: `Your application for ${vacancy.title} has been received. We'll be in touch soon.`,
      });

      // Reset form
      setFormData({ name: "", email: "", phone: "", coverLetter: "" });
      setCvFile(null);
      setCoverLetterFile(null);
      onClose();
    } catch (error) {
      console.error('Submission error:', error);
      toast({
        title: "Submission Failed",
        description: error instanceof Error ? error.message : "An error occurred while submitting your application",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] bg-white/5 backdrop-blur-lg border border-white/10 max-h-[90vh] overflow-y-auto" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(0,0,0,0.6) 100%)' }}>
        <DialogHeader>
          <DialogTitle className="text-2xl text-foreground">Apply for {vacancy?.title}</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Upload your CV to apply for this position.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">

          <div className="space-y-2">
            <Label>CV / Resume (PDF) *</Label>
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${dragActive
                ? "border-primary bg-primary/10"
                : "border-border hover:border-primary/50"
                }`}
            >
              <input
                type="file"
                id="cv-upload"
                accept=".pdf"
                onChange={handleFileInput}
                className="hidden"
              />

              {cvFile ? (
                <div className="flex items-center justify-between bg-secondary p-4 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="text-primary" size={24} />
                    <span className="text-foreground font-medium">{cvFile.name}</span>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setCvFile(null)}
                  >
                    <X size={18} />
                  </Button>
                </div>
              ) : (
                <label htmlFor="cv-upload" className="cursor-pointer">
                  <Upload className="mx-auto mb-4 text-muted-foreground" size={40} />
                  <p className="text-foreground font-medium mb-2">
                    Drag and drop your CV here
                  </p>
                  <p className="text-muted-foreground text-sm mb-4">or click to browse</p>
                  <Button type="button" variant="outline" className="pointer-events-none">
                    Choose File
                  </Button>
                </label>
              )}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-gradient-primary hover:shadow-glow min-h-[44px]"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Application"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
