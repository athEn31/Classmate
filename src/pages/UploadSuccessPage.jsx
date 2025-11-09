import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function UploadSuccessPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { questionId } = location.state || {};

  const handleRequestExpertHelp = () => {
    navigate("/request-expert", {
      state: {
        questionId,
      },
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#F6931E] font-sans">
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
      <Navbar />
      <div className="py-12 px-6">
        <div className="max-w-4xl mx-auto space-y-8 text-center">
          <h1 className="text-3xl font-bold text-[#ED5928]">Question Submitted Successfully!</h1>
          <p className="text-gray-600">Your question has been submitted, and the AI is working on a solution for you.</p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to={`/solution/${questionId || 'default'}`}
              className="py-3 px-6 bg-[#F6931E] text-white rounded-lg hover:bg-[#ED5928]"
            >
              View Solution
            </Link>
            <button
              onClick={handleRequestExpertHelp}
              className="py-3 px-6 bg-white text-[#F6931E] border border-[#FAC642] rounded-lg hover:bg-[#FAC642]/10"
            >
              Request Expert Help Now
            </button>
          </div>
          <Link to="/upload-question" className="text-[#F6931E] hover:underline">
            Submit Another Question
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}