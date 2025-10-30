import logo from "@/assets/orel-logo.png";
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
    !!localStorage.getItem("isSignedIn")
  );
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    const handleSignIn = () => {
      setIsSignedIn(true);
    };

    const handleScroll = () => {
      setIsAtTop(window.scrollY === 0);
    };

    window.addEventListener('userSignedIn', handleSignIn);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('userSignedIn', handleSignIn);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 px-3 sm:px-4 md:px-6 py-3 sm:py-4 h-16 sm:h-18 md:h-20 rounded-bl-2xl rounded-br-2xl transition-all duration-300 ${isAtTop ? 'bg-transparent' : 'bg-black'}`}>
        <div className="flex items-center justify-between relative h-full w-full">
          {/* Logo + Title */}
          <div className="flex items-center gap-2 sm:gap-3">
            <img 
              src={logo} 
              alt="OREL IT Logo" 
              className="h-8 w-28 sm:h-9 sm:w-32 md:h-10 md:w-36" 
            />
            <h1 className="text-base sm:text-lg md:text-xl text-white">Careers</h1>
          </div>

          {/* Desktop Search + User/Sign In (hidden on mobile when search is open) */}
          <div className="flex items-center h-full space-x-2 sm:space-x-3 md:space-x-4">
            {/* Search Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className={`text-white p-2 rounded-full hover:bg-white/10 transition touch-manipulation ${isSearchOpen ? 'hidden' : ''}`}
            >
              <Search size={20} className="sm:w-5 sm:h-5 md:w-6 md:h-6" />
            </button>

            {/* Desktop Search Input - Only visible on md+ screens */}
            <div
              className={`hidden md:flex relative items-center h-10 lg:h-12 transition-all duration-500 ease-in-out
                ${isSearchOpen ? "w-64 lg:w-80 opacity-100" : "w-0 opacity-0 overflow-hidden"}`}
            >
              <Input
                type="text"
                placeholder="Search Positions by Name"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-10 bg-white/10 backdrop-blur-lg border border-white/30 shadow-lg h-full text-white/60 rounded-xl focus:bg-white/20 focus:border-white/50 focus:shadow-glow w-full"
              />
              <Search
                size={20}
                className="absolute left-2 text-white/60"
              />
              <X
                size={20}
                className="absolute right-2 cursor-pointer text-white hover:text-red-500 transition"
                onClick={() => setIsSearchOpen(false)}
              />
            </div>

            {/* Conditional Sign In / User Icon */}
            {isSignedIn ? (
              <button
                onClick={() => window.location.href = "/user"}
                className="text-white p-2 rounded-full hover:bg-white/10 transition touch-manipulation"
                title="Go to User Account"
              >
                <User size={22} className="sm:w-6 sm:h-6 md:w-7 md:h-7" />
              </button>
            ) : (
              <button
                onClick={() => setShowSignInModal(true)}
                className="px-3 py-1.5 sm:px-4 sm:py-2 md:px-5 md:py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition font-semibold text-sm sm:text-base touch-manipulation"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Search Overlay - Full screen on mobile/tablet */}
      {isSearchOpen && (
        <div className="md:hidden fixed inset-0 bg-black z-[60] flex flex-col">
          {/* Mobile Search Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <h2 className="text-white text-lg font-semibold">Search Positions</h2>
            <button
              onClick={() => setIsSearchOpen(false)}
              className="text-white p-2 rounded-full hover:bg-white/10 transition"
            >
              <X size={24} />
            </button>
          </div>

          {/* Mobile Search Input */}
          <div className="p-4">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search Positions by Name"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                className="pl-12 pr-4 py-6 bg-white/10 backdrop-blur-lg border border-white/30 shadow-lg text-white/60 rounded-xl focus:bg-white/20 focus:border-white/50 focus:shadow-glow w-full text-base"
              />
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white"
                size={20}
              />
            </div>

            {/* Search Results or Empty State */}
            {searchQuery && (
              <div className="mt-4 text-white/60 text-sm">
                Searching for "{searchQuery}"...
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sign In Modal */}
      {showSignInModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[70] p-4">
          <div className="bg-neutral-900 p-6 sm:p-8 rounded-2xl shadow-lg w-full max-w-md text-white relative">
            <button
              onClick={() => setShowSignInModal(false)}
              className="absolute top-3 right-3 text-white hover:text-red-500 transition"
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