import logo from "@/assets/orel-logo.jpg";
import { Input } from "@/components/ui/input";
import { Search, X, User } from "lucide-react";
import { useState } from "react";

export const Header = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState<boolean>(
    !!localStorage.getItem("isSignedIn") // persist across refresh
  );
  const [showSignInModal, setShowSignInModal] = useState(false);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSignedIn(true);
    localStorage.setItem("isSignedIn", "true"); // persist sign in
    setShowSignInModal(false);
  };

  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black px-0 py-4 h-20">
        <div className="flex items-center justify-between relative h-full w-full">
          {/* Logo + Title */}
          <div className="flex items-center gap-3 ml-4">
            <img src={logo} alt="OREL IT Logo" className="h-10 w-36" />
            <h1 className="text-xl text-white">Careers</h1>
          </div>

          {/* Search + User/Sign In */}
          <div className="relative flex items-center h-full space-x-4 mr-6">
            {!isSearchOpen && (
              <button
                onClick={() => setIsSearchOpen(true)}
                className="text-white p-2 rounded-full hover:bg-white/10 transition"
              >
                <Search size={24} />
              </button>
            )}

            {/* Search Input */}
            <div
              className={`absolute right-12 top-1/2 -translate-y-1/2 flex items-center h-12 transition-all duration-500 ease-in-out
                ${isSearchOpen ? "w-80 opacity-100" : "w-0 opacity-0 overflow-hidden"}`}
            >
              <Input
                type="text"
                placeholder="Search Positions by Name"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-10 bg-card/50 backdrop-blur-sm border border-red-600 h-full text-white/60 rounded-xl focus:shadow-glow w-full"
              />
              <X
                size={20}
                className="absolute right-2 cursor-pointer text-white"
                onClick={() => setIsSearchOpen(false)}
              />
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-white"
                size={20}
              />
            </div>

            {/* Conditional Sign In / User Icon */}
            {isSignedIn ? (
              <button
                onClick={() => window.open("/user", "_blank")}
                className="text-white p-2 rounded-full hover:bg-white/10 transition ml-6"
              >
                <User size={26} />
              </button>
            ) : (
              <button
                onClick={() => setShowSignInModal(true)}
                className="ml-6 px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition font-semibold"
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

            <h2 className="text-2xl font-bold text-center mb-6">Sign In</h2>
            <form onSubmit={handleSignIn} className="space-y-4">
              <input
                type="email"
                placeholder="Email Address"
                required
                className="w-full p-3 rounded-md bg-neutral-800 border border-neutral-700 focus:border-red-600 outline-none"
              />
              <input
                type="password"
                placeholder="Password"
                required
                className="w-full p-3 rounded-md bg-neutral-800 border border-neutral-700 focus:border-red-600 outline-none"
              />
              <button
                type="submit"
                className="w-full py-3 bg-red-600 hover:bg-red-700 rounded-md font-semibold transition"
              >
                Sign In
              </button>
              <p className="text-center text-sm text-neutral-400">
                Don’t have an account?{" "}
                <a
                  href="/signup"
                  className="text-red-500 hover:underline"
                >
                  Sign Up
                </a>
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
