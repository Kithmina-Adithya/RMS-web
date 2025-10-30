import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { VerticalScrollVacancies } from "@/components/VerticalScrollVacancies";
import Footer from "@/components/Footer";
import SignIn from "@/components/Signin";
import { X } from "lucide-react";

const Index = () => {
  const [showSignInModal, setShowSignInModal] = useState(false);

  // ✅ Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleShowSignIn = () => setShowSignInModal(true);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header hidden on mobile, shown in Hero */}
      <div className="hidden md:block">
        <Header onShowSignIn={handleShowSignIn} />
      </div>
      <div className="flex-grow flex flex-col">
        <div className="order-1 sm:order-1">
          <Hero onShowSignIn={handleShowSignIn} />
        </div>
        <div className="order-2 sm:order-2 md:mt-0">
          <VerticalScrollVacancies onShowSignIn={handleShowSignIn} />
        </div>
      </div>
      {/* ✅ Footer stays at the bottom */}
      <Footer />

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
              onSignIn={() => setShowSignInModal(false)}
              onClose={() => setShowSignInModal(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Index;
