import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const validateEmail = (value) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(value) || "Invalid email format";
};

export default function ForgotPassword() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log("Form data:", data);
      setIsSuccess(true);
      toast.success("Reset link sent to your email");
    } catch (error) {
      toast.error("Failed to send reset link. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#F6931E] font-sans">
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
      <Navbar />
      <div className="py-12 px-6">
        <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md border border-[#FAC642]/20">
          <h2 className="text-2xl font-semibold mb-6 text-[#ED5928]">Forgot Password</h2>
          {isSuccess ? (
            <div className="space-y-4">
              <p className="text-gray-700">
                A password reset link has been sent to your registered email. Please check your inbox (and spam folder).
              </p>
              <button
                onClick={() => navigate("/login")}
                className="w-full py-2 px-4 rounded-lg text-white bg-[#F6931E] hover:bg-[#ED5928]"
              >
                Return to Login
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Registered Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="example@domain.com"
                  autoComplete="email"
                  {...register("email", {
                    required: "Email is required",
                    validate: validateEmail,
                  })}
                  className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-[#F6931E] focus:border-[#F6931E]"
                />
                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
              </div>
              <button
                type="submit"
                disabled={!isValid || isLoading}
                className="w-full py-2 px-4 rounded-lg text-white bg-[#F6931E] hover:bg-[#ED5928] disabled:opacity-50"
              >
                {isLoading ? "Sending..." : "Send Reset Link"}
              </button>
            </form>
          )}
          {!isSuccess && (
            <div className="mt-6 text-center text-sm">
              <p className="text-gray-700">
                <Link to="/login" className="hover:underline text-[#F6931E]">
                  Return to Login
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}