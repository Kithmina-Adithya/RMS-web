import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Briefcase, Calendar, FileText, Upload, X, Loader2, ArrowLeft } from "lucide-react";
import { vacancyService, Vacancy } from "@/services/vacancy";
import { useToast } from "@/components/ui/use-toast";

export default function FullDetails() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { toast } = useToast();
    const [vacancy, setVacancy] = useState<Vacancy | null>(null);
    const [loading, setLoading] = useState(true);
    const [cvFile, setCvFile] = useState<File | null>(null);
    const [dragActive, setDragActive] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const fetchVacancy = async () => {
            try {
                setLoading(true);
                const vacancies = await vacancyService.getVacancies();
                const foundVacancy = vacancies.find(v => v.id === Number(id));

                if (foundVacancy) {
                    setVacancy(foundVacancy);
                } else {
                    toast({
                        title: "Vacancy not found",
                        description: "The vacancy you're looking for doesn't exist.",
                        variant: "destructive",
                    });
                    navigate("/");
                }
            } catch (error) {
                toast({
                    title: "Error",
                    description: "Failed to load vacancy details",
                    variant: "destructive",
                });
                navigate("/");
            } finally {
                setLoading(false);
            }
        };

        fetchVacancy();
    }, [id, navigate, toast]);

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

        setIsSubmitting(true);

        // Simulate application submission
        await new Promise(resolve => setTimeout(resolve, 2000));

        toast({
            title: "Application Submitted!",
            description: `Your application for ${vacancy?.title} has been received. We'll be in touch soon.`,
        });

        setIsSubmitting(false);

        // Redirect to home page after successful submission
        setTimeout(() => {
            navigate("/");
        }, 1500);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex flex-col">
                <Header onShowSignIn={() => { }} />
                <div className="flex-1 flex items-center justify-center">
                    <Loader2 className="w-12 h-12 text-primary animate-spin" />
                </div>
                <Footer />
            </div>
        );
    }

    if (!vacancy) {
        return null;
    }

    return (
        <div className="min-h-screen bg-black flex flex-col">
            <Header onShowSignIn={() => { }} />

            <main className="flex-1 relative py-12 sm:py-16 md:py-20 lg:py-24">
                {/* Background */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
                    <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
                </div>

                <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                    {/* Back Button */}
                    <Button
                        onClick={() => navigate("/")}
                        variant="ghost"
                        className="mb-6 text-muted-foreground hover:text-foreground"
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Vacancies
                    </Button>

                    {/* Vacancy Details Card */}
                    <div className="bg-card/50 backdrop-blur-sm border border-red-600 rounded-lg p-6 sm:p-8 md:p-10 mb-8">
                        {/* Header */}
                        <div className="mb-6">
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
                                {vacancy.title}
                            </h1>
                            <Badge className="bg-primary/20 text-primary-foreground border-primary/30 text-sm md:text-base">
                                {vacancy.department}
                            </Badge>
                        </div>

                        {/* Info Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                            <div className="flex items-center text-muted-foreground">
                                <MapPin className="mr-3 h-5 w-5 text-primary flex-shrink-0" />
                                <div>
                                    <p className="text-xs text-muted-foreground/70">Location</p>
                                    <p className="text-foreground font-medium">{vacancy.location}</p>
                                </div>
                            </div>
                            <div className="flex items-center text-muted-foreground">
                                <Briefcase className="mr-3 h-5 w-5 text-primary flex-shrink-0" />
                                <div>
                                    <p className="text-xs text-muted-foreground/70">Job Type</p>
                                    <p className="text-foreground font-medium">{vacancy.type}</p>
                                </div>
                            </div>
                            {vacancy.start_date && (
                                <div className="flex items-center text-muted-foreground">
                                    <Calendar className="mr-3 h-5 w-5 text-primary flex-shrink-0" />
                                    <div>
                                        <p className="text-xs text-muted-foreground/70">Start Date</p>
                                        <p className="text-foreground font-medium">
                                            {new Date(vacancy.start_date).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                            )}
                            {vacancy.end_date && (
                                <div className="flex items-center text-muted-foreground">
                                    <Calendar className="mr-3 h-5 w-5 text-primary flex-shrink-0" />
                                    <div>
                                        <p className="text-xs text-muted-foreground/70">End Date</p>
                                        <p className="text-foreground font-medium">
                                            {new Date(vacancy.end_date).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Description */}
                        <div className="mb-8">
                            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4">
                                Job Description
                            </h2>
                            <p className="text-foreground/80 leading-relaxed whitespace-pre-line">
                                {vacancy.description}
                            </p>
                        </div>

                        {/* Requirements */}
                        <div className="mb-8">
                            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4">
                                Requirements
                            </h2>
                            <ul className="space-y-3">
                                {vacancy.requirements.map((req, index) => (
                                    <li key={index} className="flex items-start text-foreground/80">
                                        <span className="mr-3 text-primary flex-shrink-0 mt-1">•</span>
                                        <span>{req}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Additional Details */}
                        {vacancy.additional_details && (
                            <div className="mb-8">
                                <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4">
                                    Additional Information
                                </h2>
                                <p className="text-foreground/80 leading-relaxed">
                                    {vacancy.additional_details}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Application Form */}
                    <div className="bg-card/50 backdrop-blur-sm border border-red-600 rounded-lg p-6 sm:p-8 md:p-10">
                        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
                            Submit Your Application
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* CV Upload */}
                            <div className="space-y-2">
                                <label className="text-foreground font-medium">
                                    CV / Resume (PDF) *
                                </label>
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
                                            <p className="text-muted-foreground text-sm mb-4">
                                                or click to browse
                                            </p>
                                            <Button type="button" variant="outline" className="pointer-events-none">
                                                Choose File
                                            </Button>
                                        </label>
                                    )}
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="flex gap-3 pt-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => navigate("/")}
                                    className="flex-1"
                                >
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
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
