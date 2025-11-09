import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { UserIcon, ChevronDownIcon, ExclamationCircleIcon } from "@heroicons/react/24/outline";
import html2pdf from "html2pdf.js";

export default function ExpertGuidelinesPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Mock auth state
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isAcknowledgeModalOpen, setIsAcknowledgeModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const quickRefRef = useRef(null);
  const fullGuidelinesRef = useRef(null);

  // Mock user data
  const user = {
    name: "Dr. Anjali Gupta",
  };

  // Check login status (mocked)
  useEffect(() => {
    const mockToken = localStorage.getItem("mockToken");
    setIsLoggedIn(!!mockToken);
  }, []);

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("mockToken");
    setIsLoggedIn(false);
    toast.success("Logged out successfully!");
    setIsProfileDropdownOpen(false);
  };

  // Handle acknowledge and continue
  const handleAcknowledge = () => {
    setIsAcknowledgeModalOpen(false);
    toast.success("Guidelines acknowledged!");
    navigate("/expert-dashboard");
  };

  // Handle download quick reference sheet
  const handleDownloadQuickRef = () => {
    const element = quickRefRef.current;
    const opt = {
      margin: 1,
      filename: "Expert_Quick_Reference_Sheet.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    };
    html2pdf().set(opt).from(element).save();
    toast.success("Quick Reference Sheet downloaded!");
  };

  // Handle download full guidelines
  const handleDownloadFullGuidelines = () => {
    const element = fullGuidelinesRef.current;
    const opt = {
      margin: 1,
      filename: "Expert_Guidelines_Full.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    };
    html2pdf().set(opt).from(element).save();
    toast.success("Full Guidelines downloaded!");
  };

  // Sections for Table of Contents
  const sections = [
    { id: "mission", label: "Platform Mission" },
    { id: "responsibilities", label: "Roles & Responsibilities" },
    { id: "tech-requirements", label: "Technical Requirements" },
    { id: "communication", label: "Communication & Professionalism" },
    { id: "payments", label: "Session Logs & Earnings" },
    { id: "prohibited", label: "Prohibited Activities" },
    { id: "faq", label: "FAQs" },
    { id: "help", label: "Get Help" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Toast Container */}
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />

      {/* Acknowledge Modal */}
      {isAcknowledgeModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Acknowledge Guidelines</h2>
            <p className="mb-4">I understand and agree to the Expert Guidelines.</p>
            <div className="flex space-x-4">
              <button
                onClick={handleAcknowledge}
                className="py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                Confirm
              </button>
              <button
                onClick={() => setIsAcknowledgeModalOpen(false)}
                className="py-2 px-4 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header Bar */}
      <nav className="sticky top-0 bg-blue-900 text-white z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="text-xl font-bold">Classmate</Link>
          <div className="hidden md:flex space-x-6 items-center">
            <Link to="/" className="hover:text-yellow-600">Home</Link>
            <Link to="/dashboard/expert" className="hover:text-yellow-600">Dashboard</Link>
            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center focus:outline-none"
                >
                  <UserIcon className="h-6 w-6" />
                  <span className="ml-2">{user.name}</span>
                </button>
                {isProfileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-lg shadow-lg">
                    <Link
                      to="/expert-profile"
                      className="block px-4 py-2 hover:bg-gray-100"
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      Profile
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="hover:text-yellow-600">Login / Signup</Link>
            )}
          </div>
          <button
            className="md:hidden focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
              />
            </svg>
          </button>
        </div>
        {isMobileMenuOpen && (
          <div className="md:hidden bg-blue-900 text-white">
            <div className="flex flex-col space-y-4 px-6 py-4">
              <Link to="/" className="hover:text-yellow-600" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
              <Link to="/dashboard/expert" className="hover:text-yellow-600" onClick={() => setIsMobileMenuOpen(false)}>Dashboard</Link>
              {isLoggedIn ? (
                <>
                  <Link to="/expert-profile" className="hover:text-yellow-600" onClick={() => setIsMobileMenuOpen(false)}>Profile</Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="hover:text-yellow-600 text-left"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link to="/login" className="hover:text-yellow-600" onClick={() => setIsMobileMenuOpen(false)}>Login / Signup</Link>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <div className="py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
          {/* Sticky Sidebar (TOC) */}
          <nav className="md:w-1/4 hidden md:block sticky top-24 self-start">
            <h2 className="text-lg font-semibold text-blue-900 mb-4">Table of Contents</h2>
            <ul className="space-y-2">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block text-gray-700 hover:text-blue-500 hover:underline"
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile TOC Dropdown */}
          <div className="md:hidden sticky top-16 z-30 bg-gray-50 py-4">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-full flex items-center justify-between px-4 py-2 bg-blue-900 text-white rounded-lg"
            >
              <span>Jump to Section</span>
              <ChevronDownIcon className="h-5 w-5" />
            </button>
            {isMobileMenuOpen && (
              <ul className="mt-2 bg-white rounded-lg shadow-lg">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Main Content */}
          <div ref={fullGuidelinesRef} className="md:w-3/4 space-y-8">
            {/* Introduction */}
            <section>
              <h1 className="text-3xl font-bold text-blue-900">Expert Guidelines</h1>
              <p className="text-lg text-gray-600 mt-2">Everything you need to know to teach confidently on our platform</p>
              <p className="mt-4 text-gray-700">
                At Classmate, we connect students with real experts to help them understand academic concepts deeply. As an expert, you play a vital role in providing clear, encouraging, and professional guidance. These guidelines will help you align with our mission and deliver exceptional teaching experiences.
              </p>
            </section>

            {/* Platform Mission */}
            <section id="mission">
              <details className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                <summary className="text-lg font-semibold text-blue-900 cursor-pointer">Platform Mission</summary>
                <p className="mt-4 text-gray-700">
                  Classmate combines AI-driven solutions with human expertise to help students master their subjects. Our AI provides step-by-step solutions, and experts like you step in to clarify doubts, explain concepts, and provide personalized guidance.
                </p>
                <p className="mt-2 text-gray-700">
                  Together, we aim to make learning accessible, engaging, and effective for students worldwide.
                </p>
              </details>
            </section>

            {/* Roles & Responsibilities */}
            <section id="responsibilities">
              <details className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                <summary className="text-lg font-semibold text-blue-900 cursor-pointer">Roles & Responsibilities</summary>
                <ul className="mt-4 list-disc list-inside text-gray-700 space-y-2">
                  <li>Explain concepts clearly and encourage student understanding.</li>
                  <li>Clarify doubts and provide step-by-step guidance.</li>
                  <li>Use the whiteboard to illustrate complex ideas when needed.</li>
                  <li>Encourage students to ask questions and engage actively.</li>
                  <li className="font-semibold text-red-600">
                    Do not simply provide answers—explain why and how.
                  </li>
                </ul>
              </details>
            </section>

            {/* Technical Requirements */}
            <section id="tech-requirements">
              <details className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                <summary className="text-lg font-semibold text-blue-900 cursor-pointer">Technical Requirements</summary>
                <table className="mt-4 w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="p-2 border">Requirement</th>
                      <th className="p-2 border">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-2 border">Device</td>
                      <td className="p-2 border">Laptop or tablet with webcam and microphone</td>
                    </tr>
                    <tr>
                      <td className="p-2 border">Browser</td>
                      <td className="p-2 border">Latest Chrome, Firefox, or Edge</td>
                    </tr>
                    <tr>
                      <td className="p-2 border">Internet Connection</td>
                      <td className="p-2 border">Stable, at least 5 Mbps upload/download</td>
                    </tr>
                    <tr>
                      <td className="p-2 border">Optional</td>
                      <td className="p-2 border">Stylus for whiteboard annotations</td>
                    </tr>
                  </tbody>
                </table>
                <Link
                  to="/system-test"
                  className="mt-4 inline-block py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                  Check System Compatibility
                </Link>
              </details>
            </section>

            {/* Communication & Professionalism */}
            <section id="communication">
              <details className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                <summary className="text-lg font-semibold text-blue-900 cursor-pointer">Communication & Professionalism</summary>
                <div className="mt-4">
                  <h3 className="text-md font-semibold text-gray-800">Communication Guidelines</h3>
                  <details className="mt-2">
                    <summary className="text-gray-700 cursor-pointer">DOs</summary>
                    <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
                      <li>Be patient and encouraging.</li>
                      <li>Use clear and simple language.</li>
                      <li>Ask questions to understand the student’s needs.</li>
                    </ul>
                  </details>
                  <details className="mt-2">
                    <summary className="text-gray-700 cursor-pointer">DON’Ts</summary>
                    <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
                      <li>Don’t use jargon without explaining it.</li>
                      <li>Don’t rush through explanations.</li>
                      <li>Don’t be dismissive of student questions.</li>
                    </ul>
                  </details>
                </div>
                <div className="mt-4">
                  <h3 className="text-md font-semibold text-gray-800">Example Phrases</h3>
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="p-2 border">Situation</th>
                        <th className="p-2 border">Example Phrase</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="p-2 border">Encouraging</td>
                        <td className="p-2 border">"You’re doing great! Let’s break this down together."</td>
                      </tr>
                      <tr>
                        <td className="p-2 border">Clarifying</td>
                        <td className="p-2 border">"Can you tell me what you understand by this step?"</td>
                      </tr>
                      <tr>
                        <td className="p-2 border">Explaining</td>
                        <td className="p-2 border">"Let’s use the whiteboard to visualize this concept."</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div ref={quickRefRef} className="hidden">
                  <h2>Quick Reference Sheet</h2>
                  <h3>Communication Guidelines</h3>
                  <h4>DOs</h4>
                  <ul>
                    <li>Be patient and encouraging.</li>
                    <li>Use clear and simple language.</li>
                    <li>Ask questions to understand the student’s needs.</li>
                  </ul>
                  <h4>DON’Ts</h4>
                  <ul>
                    <li>Don’t use jargon without explaining it.</li>
                    <li>Don’t rush through explanations.</li>
                    <li>Don’t be dismissive of student questions.</li>
                  </ul>
                  <h3>Example Phrases</h3>
                  <table>
                    <thead>
                      <tr>
                        <th>Situation</th>
                        <th>Example Phrase</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Encouraging</td>
                        <td>"You’re doing great! Let’s break this down together."</td>
                      </tr>
                      <tr>
                        <td>Clarifying</td>
                        <td>"Can you tell me what you understand by this step?"</td>
                      </tr>
                      <tr>
                        <td>Explaining</td>
                        <td>"Let’s use the whiteboard to visualize this concept."</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <button
                  onClick={handleDownloadQuickRef}
                  className="mt-4 py-2 px-4 bg-green-500 text-white rounded-lg hover:bg-green-600"
                >
                  Download Quick Reference Sheet (PDF)
                </button>
              </details>
            </section>

            {/* Session Logs & Earnings */}
            <section id="payments">
              <details className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                <summary className="text-lg font-semibold text-blue-900 cursor-pointer">Session Logs & Earnings</summary>
                <p className="mt-4 text-gray-700">
                  Each session you conduct is logged automatically in your dashboard. You’ll be paid based on session duration and student feedback. Payments are processed monthly.
                </p>
                <Link
                  to="/dashboard/expert"
                  className="mt-4 inline-block py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                  Go to Your Dashboard
                </Link>
              </details>
            </section>

            {/* Prohibited Activities */}
            <section id="prohibited">
              <details className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                <summary className="text-lg font-semibold text-blue-900 cursor-pointer">Prohibited Activities</summary>
                <ul className="mt-4 list-disc list-inside text-gray-700 space-y-2">
                  <li className="flex items-start">
                    <ExclamationCircleIcon className="h-5 w-5 text-red-500 mr-2 mt-1" />
                    Sharing personal contact information with students.
                  </li>
                  <li className="flex items-start">
                    <ExclamationCircleIcon className="h-5 w-5 text-red-500 mr-2 mt-1" />
                    Skipping explanations and providing only final answers.
                  </li>
                  <li className="flex items-start">
                    <ExclamationCircleIcon className="h-5 w-5 text-red-500 mr-2 mt-1" />
                    Using inappropriate language or behavior.
                  </li>
                </ul>
              </details>
            </section>

            {/* FAQs */}
            <section id="faq">
              <details className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                <summary className="text-lg font-semibold text-blue-900 cursor-pointer">FAQs</summary>
                <div className="mt-4 space-y-4">
                  <details>
                    <summary className="text-gray-700 cursor-pointer">How do I start a session?</summary>
                    <p className="mt-2 text-gray-700">
                      Go to your dashboard, find the scheduled session, and click "Join Session" when it’s time.
                    </p>
                  </details>
                  <details>
                    <summary className="text-gray-700 cursor-pointer">What if a student doesn’t show up?</summary>
                    <p className="mt-2 text-gray-700">
                      Wait for 10 minutes, then mark the session as "No Show" in your dashboard.
                    </p>
                  </details>
                  <details>
                    <summary className="text-gray-700 cursor-pointer">How are payments calculated?</summary>
                    <p className="mt-2 text-gray-700">
                      Payments are based on session duration and student feedback, processed monthly.
                    </p>
                  </details>
                </div>
              </details>
            </section>

            {/* Get Help */}
            <section id="help">
              <details className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                <summary className="text-lg font-semibold text-blue-900 cursor-pointer">Get Help</summary>
                <p className="mt-4 text-gray-700">
                  Need assistance? Reach out to our support team:
                </p>
                <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
                  <li>Email: <a href="mailto:support@classmateapp.com" className="text-blue-500 hover:underline">support@classmateapp.com</a></li>
                  <li>Chat: Available in your dashboard</li>
                </ul>
                <Link
                  to="/support-ticket"
                  className="mt-4 inline-block py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                  Submit a Query
                </Link>
              </details>
            </section>

            {/* Footer Actions */}
            <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
              <button
                onClick={() => setIsAcknowledgeModalOpen(true)}
                className="py-3 px-6 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                Acknowledge & Continue
              </button>
              <button
                onClick={handleDownloadFullGuidelines}
                className="py-3 px-6 bg-green-500 text-white rounded-lg hover:bg-green-600"
              >
                Download Full Guidelines (PDF)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-6 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p>© 2025 Classmate. All rights reserved.</p>
          </div>
          <div className="flex space-x-4">
            <Link to="/terms" className="hover:underline">Terms of Service</Link>
            <Link to="/privacy" className="hover:underline">Privacy</Link>
            <Link to="/contact" className="hover:underline">Contact Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}