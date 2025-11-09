import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-white text-[#F6931E] font-sans">
      <Navbar />
      <div className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8 text-[#ED5928]">How It Works</h1>
          <div className="space-y-8">
            <div className="p-6 rounded-lg shadow-md border border-[#FAC642]/20">
              <h2 className="text-2xl font-semibold mb-4 text-[#F6931E]">1. Upload Your Question</h2>
              <p className="text-gray-700">
                Simply upload a photo or a PDF of your question. Our platform supports a wide range of subjects and formats.
              </p>
            </div>
            <div className="p-6 rounded-lg shadow-md border border-[#FAC642]/20">
              <h2 className="text-2xl font-semibold mb-4 text-[#F6931E]">2. Get an Instant AI-Powered Solution</h2>
              <p className="text-gray-700">
                Our advanced AI will analyze your question and provide you with a step-by-step solution in seconds.
              </p>
            </div>
            <div className="p-6 rounded-lg shadow-md border border-[#FAC642]/20">
              <h2 className="text-2xl font-semibold mb-4 text-[#F6931E]">3. Connect with a Live Expert</h2>
              <p className="text-gray-700">
                If you need more clarification, you can connect with one of our live experts for a one-on-one tutoring session.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
