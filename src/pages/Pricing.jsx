import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Pricing() {
  return (
    <div className="min-h-screen bg-white text-[#F6931E] font-sans">
      <Navbar />
      <div className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8 text-[#ED5928]">Pricing</h1>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-lg shadow-md border border-[#FAC642]/20 text-center">
              <h2 className="text-2xl font-semibold mb-4 text-[#F6931E]">Basic</h2>
              <p className="text-4xl font-bold mb-4 text-gray-800">$10<span className="text-lg">/month</span></p>
              <ul className="text-gray-700 space-y-2">
                <li>10 AI Solutions</li>
                <li>Limited Expert Help</li>
                <li>Email Support</li>
              </ul>
              <button className="mt-6 w-full bg-[#F6931E] text-white py-2 rounded-lg hover:bg-[#ED5928]">Get Started</button>
            </div>
            <div className="p-6 rounded-lg shadow-md border-2 border-[#F6931E] text-center">
              <h2 className="text-2xl font-semibold mb-4 text-[#F6931E]">Pro</h2>
              <p className="text-4xl font-bold mb-4 text-gray-800">$25<span className="text-lg">/month</span></p>
              <ul className="text-gray-700 space-y-2">
                <li>Unlimited AI Solutions</li>
                <li>10 Expert Sessions</li>
                <li>Priority Email Support</li>
              </ul>
              <button className="mt-6 w-full bg-[#F6931E] text-white py-2 rounded-lg hover:bg-[#ED5928]">Get Started</button>
            </div>
            <div className="p-6 rounded-lg shadow-md border border-[#FAC642]/20 text-center">
              <h2 className="text-2xl font-semibold mb-4 text-[#F6931E]">Premium</h2>
              <p className="text-4xl font-bold mb-4 text-gray-800">$50<span className="text-lg">/month</span></p>
              <ul className="text-gray-700 space-y-2">
                <li>Unlimited AI Solutions</li>
                <li>Unlimited Expert Sessions</li>
                <li>24/7 Support</li>
              </ul>
              <button className="mt-6 w-full bg-[#F6931E] text-white py-2 rounded-lg hover:bg-[#ED5928]">Get Started</button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
