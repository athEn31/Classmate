import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const schema = yup.object({
  fullName: yup.string().required("Full name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().min(8, "Password must be at least 8 characters").required("Password is required"),
  subjects: yup.array().min(1, "Select at least one subject").required("Subjects are required"),
  qualifications: yup.string().required("Qualifications are required"),
  experience: yup.number().typeError("Experience must be a number").min(0, "Experience cannot be negative").required("Experience is required"),
  availability: yup.array().min(1, "Select at least one availability slot").required("Availability is required"),
}).required();

export default function ExpertRegister() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      subjects: [],
      availability: [],
    },
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log("Form data:", data);
      navigate("/expert-dashboard");
    } catch (error) {
      console.error("Registration failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const subjectsOptions = ["Mathematics", "Physics", "Chemistry", "Biology"];
  const availabilityOptions = ["Weekdays 9 AM - 12 PM", "Weekdays 2 PM - 5 PM", "Weekends 10 AM - 1 PM"];

  return (
    <div className="min-h-screen bg-white text-[#F6931E] font-sans">
      <Navbar />
      <div className="py-12 px-6">
        <div className="max-w-lg mx-auto bg-white p-8 rounded-lg shadow-md border border-[#FAC642]/20">
          <h2 className="text-2xl font-semibold mb-6 text-[#ED5928]">Become an Expert</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name</label>
              <input id="fullName" type="text" {...register("fullName")} className="mt-1 w-full p-2 border rounded-lg focus:ring-[#F6931E] focus:border-[#F6931E]" />
              {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>}
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
              <input id="email" type="email" {...register("email")} className="mt-1 w-full p-2 border rounded-lg focus:ring-[#F6931E] focus:border-[#F6931E]" />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
              <input id="password" type="password" {...register("password")} className="mt-1 w-full p-2 border rounded-lg focus:ring-[#F6931E] focus:border-[#F6931E]" />
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Subjects of Expertise</label>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {subjectsOptions.map((subject) => (
                  <label key={subject} className="inline-flex items-center">
                    <input type="checkbox" value={subject} {...register("subjects")} className="focus:ring-[#F6931E]" />
                    <span className="ml-2 text-gray-700">{subject}</span>
                  </label>
                ))}
              </div>
              {errors.subjects && <p className="text-red-500 text-sm mt-1">{errors.subjects.message}</p>}
            </div>
            <div>
              <label htmlFor="qualifications" className="block text-sm font-medium text-gray-700">Qualifications</label>
              <textarea id="qualifications" {...register("qualifications")} className="mt-1 w-full p-2 border rounded-lg focus:ring-[#F6931E] focus:border-[#F6931E]" rows="3" />
              {errors.qualifications && <p className="text-red-500 text-sm mt-1">{errors.qualifications.message}</p>}
            </div>
            <div>
              <label htmlFor="experience" className="block text-sm font-medium text-gray-700">Years of Experience</label>
              <input id="experience" type="number" {...register("experience")} className="mt-1 w-full p-2 border rounded-lg focus:ring-[#F6931E] focus:border-[#F6931E]" />
              {errors.experience && <p className="text-red-500 text-sm mt-1">{errors.experience.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Availability</label>
              <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-2">
                {availabilityOptions.map((slot) => (
                  <label key={slot} className="inline-flex items-center">
                    <input type="checkbox" value={slot} {...register("availability")} className="focus:ring-[#F6931E]" />
                    <span className="ml-2 text-gray-700">{slot}</span>
                  </label>
                ))}
              </div>
              {errors.availability && <p className="text-red-500 text-sm mt-1">{errors.availability.message}</p>}
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#F6931E] text-white py-2 rounded-lg hover:bg-[#ED5928] disabled:bg-gray-400"
            >
              {isSubmitting ? "Submitting..." : "Register as Expert"}
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}