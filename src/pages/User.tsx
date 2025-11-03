import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { User as UserIcon, LogOut, Home } from "lucide-react";
import { ApplicationCard, Application } from "@/components/ApplicationCard";
import { Header } from "@/components/Header";
import Footer from "@/components/Footer";
import { authService } from "@/services/auth";

const User = () => {
  const navigate = useNavigate();

  // Get user data from localStorage (stored during login)
  const user = authService.getCurrentUser();
  const userName = user ? user.name : "User";

  // Mock applications data - in real app this would come from API
  const applications: Application[] = [
    {
      id: 1,
      vacancyName: "Senior Software Engineer",
      status: {
        pending: 'done',
        shortlisting: 'done',
        interview: 'pending'
      },
      interviewDetails: {
        date: "2024-01-15",
        time: "14:00",
        interviewers: ["Sarah Johnson", "Mike Chen"],
        meetingLink: "https://teams.microsoft.com/meeting-link",
        type: "Technical Interview"
      }
    },
    {
      id: 2,
      vacancyName: "Frontend Developer",
      status: {
        pending: 'done',
        shortlisting: 'pending',
        interview: 'pending'
      }
    },
    {
      id: 3,
      vacancyName: "DevOps Engineer",
      status: {
        pending: 'rejected',
        shortlisting: 'rejected',
        interview: 'rejected'
      }
    },
    {
      id: 4,
      vacancyName: "Product Manager",
      status: {
        pending: 'rejected',
        shortlisting: 'rejected',
        interview: 'rejected'
      }
    },
    {
      id: 5,
      vacancyName: "Data Scientist",
      status: {
        pending: 'done',
        shortlisting: 'rejected',
        interview: 'rejected'
      }
    },
    {
      id: 6,
      vacancyName: "UX Designer",
      status: {
        pending: 'done',
        shortlisting: 'done',
        interview: 'rejected'
      }
    },
    {
      id: 7,
      vacancyName: "Full Stack Developer",
      status: {
        pending: 'done',
        shortlisting: 'done',
        interview: 'done'
      }
    }
  ];

  const handleLogout = () => {
    localStorage.removeItem("isSignedIn");
    navigate("/");
    // Force page reload to update header state
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Header onShowSignIn={() => {}} />
      <div className="flex-grow px-4 sm:px-6 md:px-8 pt-20 sm:pt-24 pb-8">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 sm:mb-12">
            <div className="flex items-center space-x-4 sm:space-x-6 mb-4 sm:mb-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0">
                <UserIcon size={32} className="sm:w-10 sm:h-10" />
              </div>
              <div className="text-left">
                <h1 className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">Hello, {userName}!</h1>
                <p className="text-neutral-400 text-sm sm:text-base">Welcome back to your dashboard</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
              <Button
                onClick={() => navigate("/")}
                className="bg-white hover:bg-gray-100 text-black px-4 sm:px-6 py-2 rounded-lg font-semibold transition flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <Home size={18} className="sm:w-5 sm:h-5" />
                Back to Home
              </Button>
              <Button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 sm:px-6 py-2 rounded-lg font-semibold transition flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <LogOut size={18} className="sm:w-5 sm:h-5" />
                Log Out
              </Button>
            </div>
          </div>

          {/* Applications Section */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center mb-6">Your Applications</h2>
            {applications.length === 0 ? (
              <div className="text-center text-neutral-400">
                <p>You haven't applied to any positions yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {applications.map((application) => (
                  <ApplicationCard key={application.id} application={application} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default User;
