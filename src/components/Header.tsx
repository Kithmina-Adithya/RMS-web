import logo from "@/assets/orel-logo.jpg";
import { Input } from "@/components/ui/input";
import { Search, X } from "lucide-react";
import { useState } from "react";

export const Header = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black px-6 py-4 h-20">
      <div className="container mx-auto flex items-center justify-between relative h-full">
        {/* Logo + Title */}
        <div className="flex items-center gap-3">
          <img src={logo} alt="OREL IT Logo" className="h-10 w-36" />
          <div>
            <h1 className="text-xl text-white">Careers</h1>
          </div>
        </div>

        {/* Search Icon + Sliding Input */}
        <div className="relative flex items-center h-full">
          {!isSearchOpen && (
            <button
              onClick={() => setIsSearchOpen(true)}
              className="text-white p-2 rounded-full hover:bg-white/10 transition"
            >
              <Search size={24} />
            </button>
          )}

          <div
            className={`absolute right-0 top-1/2 -translate-y-1/2 flex items-center h-12 transition-all duration-500 ease-in-out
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
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white" size={20} />
          </div>
        </div>
      </div>
    </header>
  );
};
