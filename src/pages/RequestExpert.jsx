import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function RequestExpert() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log("Form data:", data);
      toast.success("Your request has been submitted successfully!");
      setTimeout(() => {
        navigate("/student-dashboard");
      }, 1500);
    } catch (error) {
      toast.error("Failed to submit request. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const subjects = ["Physics", "Mathematics", "Chemistry", "Computer Science"];

  return (
    <div className="min-h-screen bg-white text-[#F6931E] font-sans">
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
      <Navbar />
      <div className="py-12 px-6">
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md border border-[#FAC642]/20">
          <h2 className="text-2xl font-semibold mb-6 text-[#ED5928]">Request Live Help from an Expert</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700">
                Select Subject
              </label>
              <select
                id="subject"
                {...register("subject", { required: "Subject is required" })}
                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-[#F6931E] focus:border-[#F6931E]"
              >
                <option value="">-- Select a subject --</option>
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
              {errors.subject && <p className="mt-1 text-sm text-red-500">{errors.subject.message}</p>}
            </div>
            <div>
              <label htmlFor="topic" className="block text-sm font-medium text-gray-700">
                Enter Topic or Concept
              </label>
              <input
                id="topic"
                type="text"
                {...register("topic", { required: "Topic is required" })}
                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-[#F6931E] focus:border-[#F6931E]"
              />
              {errors.topic && <p className="mt-1 text-sm text-red-500">{errors.topic.message}</p>}
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                What do you need help with?
              </label>
              <textarea
                id="description"
                {...register("description", { required: "Description is required" })}
                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-[#F6931E] focus:border-[#F6931E]"
                rows="4"
              />
              {errors.description && <p className="mt-1 text-sm text-red-500">{errors.description.message}</p>}
            </div>
            <button
              type="submit"
              disabled={!isValid || isLoading}
              className="w-full py-2 px-4 rounded-lg text-white bg-[#F6931E] hover:bg-[#ED5928] disabled:opacity-50"
            >
              {isLoading ? "Submitting..." : "Request Expert Help"}
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}