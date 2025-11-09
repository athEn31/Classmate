import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-sky-950 text-white py-6 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <p>© 2025 Classmate. All rights reserved.</p>
        </div>
        <div className="flex space-x-4">
          <Link to="/about" className="hover:underline">About</Link>
          <Link to="/contact" className="hover:underline">Contact</Link>
          <Link to="/terms" className="hover:underline">Terms of Service</Link>
          <Link to="/privacy" className="hover:underline">Privacy Policy</Link>
        </div>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="mailto:support@classmateapp.com" className="hover:text-yellow-600">Email</a>
          <a href="https://twitter.com/classmateapp" className="hover:text-yellow-600">Twitter</a>
          <a href="https://facebook.com/classmateapp" className="hover:text-yellow-600">Facebook</a>
        </div>
      </div>
    </footer>
  );
}
