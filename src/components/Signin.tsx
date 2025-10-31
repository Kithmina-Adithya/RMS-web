import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { authService } from "@/services/auth";

interface SignInProps {
  isModal?: boolean;
  onSignIn?: () => void;
  onClose?: () => void;
}

export const SignIn = ({ isModal = false, onSignIn, onClose }: SignInProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const data = await authService.login(email, password);

      if (data.success) {
        // Dispatch custom event to update header
        window.dispatchEvent(new CustomEvent('userSignedIn'));

        toast({
          title: "Login Successful",
          description: data.message,
        });

        if (isModal && onSignIn) {
          onSignIn();
        } else {
          navigate("/");
        }
      } else {
        toast({
          title: "Login Failed",
          description: data.message || "Invalid credentials",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Login error:", error);
      toast({
        title: "Login Failed",
        description: error.message || "An error occurred during login. Please try again.",
        variant: "destructive",
      });
    }
      setIsLoading(false);
    }
  };

  const formContent = (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-3xl font-bold text-center mb-6">Sign In</h2>

      <input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="w-full p-3 rounded-md bg-neutral-800 border border-neutral-700 focus:border-red-600 outline-none"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        className="w-full p-3 rounded-md bg-neutral-800 border border-neutral-700 focus:border-red-600 outline-none"
      />

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 bg-red-600 hover:bg-red-700 rounded-md font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? "Signing In..." : "Sign In"}
      </button>

      <p className="text-center text-sm text-neutral-400 mt-3">
        Don’t have an account?{" "}
        <a href="/signup" className="text-red-500 hover:underline">
          Sign Up
        </a>
      </p>
    </form>
  );

  if (isModal) {
    return formContent;
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="bg-neutral-900 p-8 rounded-2xl shadow-lg w-full max-w-md text-white">
        {formContent}
      </div>
    </div>
  );
};

export default SignIn;
