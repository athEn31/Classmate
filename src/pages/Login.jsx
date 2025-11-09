import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Validation schema (we'll use react-hook-form without yup for simplicity)
const validateEmail = (value) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(value) || "Invalid email format";
};

export default function Login() {
  const [userType, setUserType] = useState("student"); // Default to student
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    setLoginError("");
    try {
      // Mock API call to /api/auth/login
      const response = await mockLoginApi({
        email: data.email,
        password: data.password,
        userType,
      });

      // Store token based on "Remember Me" option
      const storage = rememberMe ? localStorage : sessionStorage;
      storage.setItem("authToken", response.token);

      // Redirect based on user type
      const redirectPath = userType === "student" ? "/dashboard/student" : "/expert-dashboard";
      navigate(redirectPath);
    } catch (error) {
      setFailedAttempts((prev) => prev + 1);
      setLoginError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Mock API function (replace with actual API call)
  const mockLoginApi = (data) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate different responses based on email/password
        if (data.email === "test@example.com" && data.password === "password123") {
          resolve({
            token: "mock-jwt-token",
            userRole: data.userType,
          });
        } else if (!data.email.includes("@")) {
          reject(new Error("Email not registered"));
        } else if (data.password.length < 8) {
          reject(new Error("Incorrect password"));
        } else {
          reject(new Error("Account disabled by admin"));
        }
      }, 1000); // Simulate network delay
    });
  };

  // Handle Enter key press in password field
  const handlePasswordKeyDown = (e) => {
    if (e.key === "Enter" && isValid) {
      handleSubmit(onSubmit)();
    }
  };

  // Reset login error when user type changes
  useEffect(() => {
    setLoginError("");
    setFailedAttempts(0);
  }, [userType]);

  return (
    <div className="min-h-screen bg-white text-[#F6931E] font-sans">
      <Navbar />
      <div className="py-12 px-6">
        <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md border border-[#FAC642]/20">
          <h2 className="text-2xl font-semibold mb-6 text-[#ED5928]">Login</h2>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Are you a Student or an Expert?</label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  value="student"
                  checked={userType === "student"}
                  onChange={() => setUserType("student")}
                  className="form-radio text-[#F6931E] focus:ring-[#F6931E]"
                />
                <span className="ml-2 text-gray-700">Student</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  value="expert"
                  checked={userType === "expert"}
                  onChange={() => setUserType("expert")}
                  className="form-radio text-[#ED5928] focus:ring-[#ED5928]"
                />
                <span className="ml-2 text-gray-700">Expert</span>
              </label>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                {...register("email", {
                  required: "Email is required",
                  validate: validateEmail,
                })}
                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-[#F6931E] focus:border-[#F6931E]"
                aria-label="Email address"
              />
              {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: { value: 8, message: "Password must be at least 8 characters" },
                  })}
                  onKeyDown={handlePasswordKeyDown}
                  onPaste={(e) => e.preventDefault()} // Prevent paste
                  className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-[#F6931E] focus:border-[#F6931E]"
                  aria-label="Password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>}
            </div>

            <div className="flex justify-between items-center">
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="form-checkbox text-[#F6931E] focus:ring-[#F6931E]"
                />
                <span className="ml-2 text-sm text-gray-700">Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-sm hover:underline text-[#F6931E]">
                Forgot Password?
              </Link>
            </div>

            {loginError && (
              <div className="text-sm text-red-500">
                {loginError} {failedAttempts > 0 && `(Attempt ${failedAttempts})`}
              </div>
            )}

            <button
              type="submit"
              disabled={!isValid || isLoading}
              className="w-full py-2 px-4 rounded-lg text-white bg-[#F6931E] hover:bg-[#ED5928] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <svg className="animate-spin h-5 w-5 mx-auto text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8h8a8 8 0 01-16 0z"></path>
                </svg>
              ) : (
                "Login"
              )}
            </button>
          </form>

          <div className="mt-6 text-center text-sm">
            <p className="text-gray-700">New here?</p>
            <div className="flex justify-center space-x-4 mt-2">
              <Link to="/register-student" className="text-[#F6931E] hover:underline">
                Register as Student
              </Link>
              <Link to="/register-expert" className="text-[#ED5928] hover:underline">
                Register as Expert
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}