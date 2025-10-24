import { useState } from "react";
import { User, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";

interface HeaderProps {
  isSignedIn: boolean;
  onShowSignIn: () => void;
}

export const Header = ({ isSignedIn, onShowSignIn }: HeaderProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black px-6 py-4 h-20 flex justify-between items-center">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <img src="/logo.png" alt="Logo" className="h-10 w-36" />
        <h1 className="text-xl text-white">Careers</h1>
      </div>

      {/* Search + User / Sign In */}
      <div className="flex items-center gap-4">
        {!isSearchOpen && (
          <button onClick={() => setIsSearchOpen(true)} className="text-white p-2 rounded-full hover:bg-white/10">
            <Search size={24} />
          </button>
        )}

        {isSearchOpen && (
          <div className="relative">
            <Input
              type="text"
              placeholder="Search Positions"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-10 bg-card/50 text-white rounded-xl"
            />
            <X className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-white" onClick={() => setIsSearchOpen(false)} />
          </div>
        )}

        {isSignedIn ? (
          <button onClick={() => window.open("/user")} className="text-white p-2 rounded-full hover:bg-white/10">
            <User size={26} />
          </button>
        ) : (
          <button onClick={onShowSignIn} className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold">
            Sign In
          </button>
        )}
      </div>
    </header>
  );
};
export default Header;