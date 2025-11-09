import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { UserIcon, ArrowLeftIcon } from "@heroicons/react/24/outline";
import { format, parseISO } from "date-fns";
import { MathJax, MathJaxContext } from "better-react-mathjax";
import html2pdf from "html2pdf.js";

export default function SolutionPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Mock auth state
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [expandedSteps, setExpandedSteps] = useState({});
  const navigate = useNavigate();
  const location = useLocation();
  const solutionRef = useRef(null);

  // Mock question and solution data
  const questionData = {
    id: "q123",
    question: "What is the value of acceleration when force is 10N and mass is 2kg?",
    subject: "Physics",
    topic: "Newton's Laws",
    timestamp: "2025-06-15T10:00:00",
    steps: [
      {
        stepNumber: 1,
        explanation: "We use Newton's second law: \\( F = ma \\). Given \\( F = 10N \\) and \\( m = 2kg \\), solve for \\( a \\).",
        equation: "\\( a = \\frac{F}{m} = \\frac{10}{2} = 5 \\text{ m/s}^2 \\)",
      },
      {
        stepNumber: 2,
        explanation: "Final answer: The acceleration is \\( a = 5 \\text{ m/s}^2 \\).",
        equation: null,
      },
    ],
  };

  // Mock user data
  const user = {
    name: "Ananya Sharma",
  };

  // Check login status (mocked)
  useEffect(() => {
    // Simulate checking auth token from localStorage or context
    const mockToken = localStorage.getItem("mockToken");
    setIsLoggedIn(!!mockToken);
  }, []);

  // Toggle step collapse/expand
  const toggleStep = (stepNumber) => {
    setExpandedSteps((prev) => ({
      ...prev,
      [stepNumber]: !prev[stepNumber],
    }));
  };

  // Handle expert help request per step
  const handleExpertHelpStep = (step) => {
    if (!isLoggedIn) {
      setIsLoginModalOpen(true);
      return;
    }
    navigate("/request-expert", {
      state: {
        questionId: questionData.id,
        subject: questionData.subject,
        topic: questionData.topic,
        stepNumber: step.stepNumber,
        stepExplanation: step.explanation,
      },
    });
  };

  // Handle global expert help request
  const handleGlobalExpertHelp = () => {
    if (!isLoggedIn) {
      setIsLoginModalOpen(true);
      return;
    }
    navigate("/request-expert", {
      state: {
        questionId: questionData.id,
        subject: questionData.subject,
        topic: questionData.topic,
      },
    });
  };

  // Handle download as PDF
  const handleDownloadPDF = () => {
    const element = solutionRef.current;
    const opt = {
      margin: 1,
      filename: `Solution_${questionData.subject}_${questionData.id}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    };
    html2pdf().set(opt).from(element).save();
    toast.success("Solution downloaded as PDF!");
  };

  // Handle save to dashboard
  const handleSaveToDashboard = () => {
    // Mock saving to dashboard
    toast.success("Solution saved to your dashboard!");
    // In a real app, this would make an API call to save the solution
  };

  // Handle login prompt
  const handleLoginRedirect = () => {
    setIsLoginModalOpen(false);
    navigate("/login", { state: { from: location.pathname } });
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("mockToken");
    setIsLoggedIn(false);
    toast.success("Logged out successfully!");
    setIsProfileDropdownOpen(false);
  };

  // MathJax configuration
  const mathJaxConfig = {
    tex: {
      inlineMath: [["\\(", "\\)"]],
    },
    startup: {
      typeset: true,
    },
    options: {
      renderActions: {
        /* This is a custom render action that will be called after the MathJax rendering is complete.
         * It checks if the MathJax output contains an SVG element. If not, it logs an error to the console.
         * This is useful for debugging MathJax rendering issues.
         */
        checkSVGOutput: [
          10,
          () => {
            const mathJaxOutput = document.querySelector('.MathJax');
            if (mathJaxOutput && !mathJaxOutput.querySelector('svg')) {
              console.error("Failed to render the equation. No SVG output found.");
            }
          },
          (doc) => doc.typeset(),
          true
        ]
      }
    },
    svg: {
      fontCache: 'global'
    }
  };

  return (
    <MathJaxContext config={mathJaxConfig}>
      <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
        {/* Toast Container */}
        <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />

        {/* Login Modal */}
        {isLoginModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h2 className="text-xl font-semibold mb-4">Login Required</h2>
              <p className="mb-4">You need to login to request expert help.</p>
              <div className="flex space-x-4">
                <button
                  onClick={handleLoginRedirect}
                  className="py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                  Login Now
                </button>
                <button
                  onClick={() => setIsLoginModalOpen(false)}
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
            <div className="flex space-x-6 items-center">
              <Link to="/" className="hover:text-yellow-600">Home</Link>
              <Link to="/dashboard/student" className="hover:text-yellow-600">Dashboard</Link>
              <Link to="/ask-question" className="hover:text-yellow-600">Ask Question</Link>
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
                        to="/student-profile"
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
          </div>
        </nav>

        {/* Main Content */}
        <div className="py-12 px-6">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Back to Dashboard */}
            <Link to="/dashboard/student" className="flex items-center text-blue-500 hover:underline">
              <ArrowLeftIcon className="h-5 w-5 mr-2" />
              Back to Dashboard
            </Link>

            {/* Question Title Section */}
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
              <h1 className="text-2xl font-semibold text-blue-900 mb-2">
                Q: {questionData.question}
              </h1>
              <div className="flex space-x-4 mb-2">
                <span className="text-gray-700"><strong>Subject:</strong> {questionData.subject}</span>
                <span className="text-gray-700"><strong>Topic:</strong> {questionData.topic}</span>
              </div>
              <p className="text-gray-600 mb-2">
                Asked on: {format(parseISO(questionData.timestamp), "d MMMM yyyy, h:mm a")}
              </p>
              <button
                onClick={() => toast.info("Edit or Rephrase Question feature will be implemented later.")}
                className="text-blue-500 hover:underline"
              >
                Edit or Rephrase Question
              </button>
            </div>

            {/* Step-by-Step Solution */}
            <div ref={solutionRef} className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
              <h2 className="text-2xl font-semibold text-blue-900 mb-4">Solution</h2>
              <div className="space-y-6">
                {questionData.steps.map((step) => (
                  <div key={step.stepNumber} className="border-b pb-4">
                    <div
                      className="flex justify-between items-center cursor-pointer"
                      onClick={() => toggleStep(step.stepNumber)}
                    >
                      <h3 className="text-lg font-semibold text-gray-800">
                        Step {step.stepNumber}
                      </h3>
                      <span>{expandedSteps[step.stepNumber] ? "Collapse" : "Expand"}</span>
                    </div>
                    {expandedSteps[step.stepNumber] !== false && (
                      <div className="mt-2">
                        <p className="text-gray-700 mb-2">
                          <MathJax>{step.explanation}</MathJax>
                        </p>
                        {step.equation && (
                          <div className="bg-yellow-100 p-3 rounded-lg mb-2">
                            <MathJax>{step.equation}</MathJax>
                          </div>
                        )}
                        <button
                          onClick={() => handleExpertHelpStep(step)}
                          className="py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                        >
                          Need Expert Help on this Step?
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
              <button
                onClick={handleDownloadPDF}
                className="py-2 px-4 bg-green-500 text-white rounded-lg hover:bg-green-600"
              >
                Download as PDF
              </button>
              <button
                onClick={handleSaveToDashboard}
                className="py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                Save to Dashboard
              </button>
            </div>
          </div>
        </div>

        {/* Global Expert Help Floating Button */}
        <button
          onClick={handleGlobalExpertHelp}
          className="fixed bottom-6 right-6 py-3 px-6 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 z-50"
        >
          Confused? Ask an Expert Now
        </button>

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
            <div className="mt-4 md:mt-0">
              <button
                onClick={() => toast.info("Feedback feature will be implemented later.")}
                className="hover:text-yellow-600"
              >
                Give Feedback
              </button>
            </div>
          </div>
        </footer>
      </div>
    </MathJaxContext>
  );
}