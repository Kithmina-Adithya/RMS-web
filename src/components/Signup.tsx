import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface FormData {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  agreed: boolean;
}

export default function SignUp() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreed: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.agreed) {
      alert("You must agree to the terms and conditions.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    console.log("User signed up:", formData);

    // ✅ Mark user as signed in
    localStorage.setItem("isSignedIn", "true");

    // Dispatch custom event to update header
    window.dispatchEvent(new CustomEvent('userSignedIn'));

    // ✅ Redirect to home page
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-neutral-900 p-8 rounded-2xl shadow-lg w-full max-w-md text-white space-y-4"
      >
        <h2 className="text-2xl font-bold text-center mb-4">Sign Up</h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full p-3 rounded-md bg-neutral-800 border border-neutral-700 focus:border-red-600 outline-none"
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full p-3 rounded-md bg-neutral-800 border border-neutral-700 focus:border-red-600 outline-none"
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
          className="w-full p-3 rounded-md bg-neutral-800 border border-neutral-700 focus:border-red-600 outline-none"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          className="w-full p-3 rounded-md bg-neutral-800 border border-neutral-700 focus:border-red-600 outline-none"
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
          className="w-full p-3 rounded-md bg-neutral-800 border border-neutral-700 focus:border-red-600 outline-none"
        />

        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            name="agreed"
            checked={formData.agreed}
            onChange={handleChange}
            className="accent-red-600"
          />
          <span>I agree to the terms and conditions</span>
        </label>

        <button
          type="submit"
          className="w-full py-3 bg-red-600 hover:bg-red-700 rounded-md font-semibold transition"
        >
          Sign Up
        </button>

        <p className="text-center text-sm text-neutral-400">
          Already have an account?{" "}
          <a href="/signin" className="text-red-500 hover:underline">
            Sign In
          </a>
        </p>
      </form>
    </div>
  );
}
