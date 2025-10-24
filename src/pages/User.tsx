import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { User as UserIcon, LogOut } from "lucide-react";

const User = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isSignedIn");
    navigate("/");
    // Force page reload to update header state
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
      <div className="bg-neutral-900 p-8 rounded-2xl shadow-lg w-full max-w-md text-center">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center">
            <UserIcon size={40} />
          </div>
        </div>

        <h1 className="text-2xl font-bold mb-2">Welcome to Your Account</h1>
        <p className="text-neutral-400 mb-8">You are successfully signed in.</p>

        <Button
          onClick={handleLogout}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2"
        >
          <LogOut size={20} />
          Log Out
        </Button>
      </div>
    </div>
  );
};

export default User;
