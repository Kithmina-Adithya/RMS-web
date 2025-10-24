import logo from "@/assets/orel-logo.jpg";
import { Input } from "@/components/ui/input";
import { Search, X, User } from "lucide-react";
import { useState, useEffect } from "react";
import SignIn from "./Signin";

interface HeaderProps {
  onShowSignIn: () => void;
}

export const Header = ({ onShowSignIn }: HeaderProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState<boolean>(
    !!localStorage.getItem("isSignedIn") // persist across refresh
  );

  // Listen for sign in events
  useEffect(() => {
    const handleSignIn = () => {
      setIsSignedIn(true);
    };

    window.addEventListener('userSignedIn', handleSignIn);
    return () => window.removeEventListener('userSignedIn', handleSignIn);
  }, []);
  const [showSignInModal, setShowSignInModal] = useState(false);



  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-2 sm:py-3 md:py-4 h-12 sm:h-14 md:h-16 lg:h-18 xl:h-20">
        <div className="flex items-center justify-between relative h-full w-full max-w-7xl mx-auto">
          {/* Logo + Title */}
          <div className="flex items-center gap-1 sm:gap-2 md:gap-3">
            <img src={logo} alt="OREL IT Logo" className="h-5 sm:h-6 md:h-8 lg:h-10 xl:h-12 w-16 sm:w-20 md:w-28 lg:w-36 xl:w-44" />
            <h1 className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-white">Careers</h1>
          </div>

          {/* Search + User/Sign In */}
          <div className="relative flex items-center h-full space-x-0.5 sm:space-x-1 md:space-x-2 lg:space-x-4">
            {!isSearchOpen && (
              <button
                onClick={() => setIsSearchOpen(true)}
                className="text-white p-1 sm:p-1.5 md:p-2 rounded-full hover:bg-white/10 transition"
              >
                <Search size={16} className="sm:w-[18px] sm:h-[18px] md:w-5 md:h-5 lg:w-6 lg:h-6" />
              </button>
            )}

            {/* Search Input */}
            <div
              className={`absolute right-10 sm:right-12 md:right-16 lg:right-20 xl:right-24 top-1/2 -translate-y-1/2 flex items-center h-6 sm:h-8 md:h-10 lg:h-12 transition-all duration-500 ease-in-out
                ${isSearchOpen ? "w-32 sm:w-48 md:w-64 lg:w-72 xl:w-80 opacity-100" : "w-0 opacity-0 overflow-hidden"}`}
            >
              <Input
                type="text"
                placeholder="Search Positions by Name"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-4 sm:pl-6 md:pl-8 lg:pl-10 pr-4 sm:pr-6 md:pr-8 lg:pr-10 bg-card/50 backdrop-blur-sm border border-red-600 h-full text-white/60 rounded-xl focus:shadow-glow w-full text-xs sm:text-xs md:text-sm lg:text-base"
              />
              <X
                size={12}
                className="absolute right-1 sm:right-1.5 md:right-2 cursor-pointer text-white sm:w-3 sm:h-3 md:w-4 md:h-4 lg:w-5 lg:h-5"
                onClick={() => setIsSearchOpen(false)}
              />
              <Search
                className="absolute left-1 sm:left-1.5 md:left-2 lg:left-3 top-1/2 -translate-y-1/2 text-white"
                size={12}
              />
            </div>

            {/* Conditional Sign In / User Icon */}
            {isSignedIn ? (
              <button
                onClick={() => window.location.href = "/user"}
                className="text-white p-1 sm:p-1.5 md:p-2 rounded-full hover:bg-white/10 transition ml-1 sm:ml-2 md:ml-4 lg:ml-6"
                title="Go to User Account"
              >
                <User size={16} className="sm:w-[18px] sm:h-[18px] md:w-5 md:h-5 lg:w-[26px] lg:h-[26px]" />
              </button>
            ) : (
              <button
                onClick={() => setShowSignInModal(true)}
                className="ml-1 sm:ml-2 md:ml-4 lg:ml-6 px-1.5 sm:px-2 md:px-3 lg:px-5 py-0.5 sm:py-1 md:py-1.5 lg:py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition font-semibold text-xs sm:text-xs md:text-sm lg:text-base"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Sign In Modal */}
      {showSignInModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60]">
          <div className="bg-neutral-900 p-8 rounded-2xl shadow-lg w-full max-w-md text-white relative">
            <button
              onClick={() => setShowSignInModal(false)}
              className="absolute top-3 right-3 text-white hover:text-red-500"
            >
              <X size={24} />
            </button>
            <SignIn
              isModal={true}
              onSignIn={() => {
                setIsSignedIn(true);
                setShowSignInModal(false);
              }}
              onClose={() => setShowSignInModal(false)}
            />
          </div>
        </div>
      )}
    </>
  );
};
