import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 bg-white border-b border-[#FAC642]/10 z-50">
      <div className="max-w-5xl mx-auto px-4 py-2.5 flex justify-between items-center">
        {/* Logo/Brand */}
        <Link to="/" className="flex items-center">
          <img
            src="/logo2.png"
            alt="Classmate Logo"
            className="h-10 w-auto transition-transform hover:scale-105"
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <Link to="/" className="text-[#F6931E] hover:text-[#ED5928] text-sm font-medium transition-colors">Home</Link>
          <Link to="/how-it-works" className="text-[#F6931E] hover:text-[#ED5928] text-sm font-medium transition-colors">How It Works</Link>
          <Link to="/pricing" className="text-[#F6931E] hover:text-[#ED5928] text-sm font-medium transition-colors">Pricing</Link>
          <Link to="/login" className="bg-white text-[#F6931E] px-4 py-1.5 text-sm font-medium rounded-md hover:bg-[#FAC642]/10 transition-all border border-[#FAC642]">
            Login
          </Link>
          <Link to="/register-student" className="bg-[#F6931E] text-white px-4 py-1.5 text-sm font-medium rounded-md hover:bg-[#ED5928] transition-all">
            Get Started
          </Link>
        </div>
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#FAC642]/10">
          <div className="flex flex-col space-y-3 px-4 py-3">
            <Link to="/" className="text-[#F6931E] hover:text-[#ED5928] text-sm font-medium" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/how-it-works" className="text-[#F6931E] hover:text-[#ED5928] text-sm font-medium" onClick={() => setIsMenuOpen(false)}>How It Works</Link>
            <Link to="/pricing" className="text-[#F6931E] hover:text-[#ED5928] text-sm font-medium" onClick={() => setIsMenuOpen(false)}>Pricing</Link>
            <Link to="/login" className="text-[#F6931E] hover:text-[#ED5928] text-sm font-medium" onClick={() => setIsMenuOpen(false)}>Login</Link>
            <Link
              to="/register-student"
              className="bg-[#F6931E] text-white px-4 py-1.5 text-sm font-medium rounded-md hover:bg-[#ED5928] transition-all text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
