import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Add animation keyframes
const styles = `
  @keyframes float {
    0% {
      transform: translateY(0px) rotate(0deg);
      opacity: 0.8;
    }
    50% {
      transform: translateY(-20px) rotate(5deg);
      opacity: 0.6;
    }
    100% {
      transform: translateY(0px) rotate(0deg);
      opacity: 0.8;
    }
  }

  .animate-float {
    animation: float 6s ease-in-out infinite;
  }

  .animation-delay-1000 {
    animation-delay: 1s;
  }
  
  .animation-delay-2000 {
    animation-delay: 2s;
  }
  
  .animation-delay-3000 {
    animation-delay: 3s;
  }

  .animation-delay-3500 {
    animation-delay: 3.5s;
  }
  
  .animation-delay-4000 {
    animation-delay: 4s;
  }

  .animation-delay-5000 {
    animation-delay: 5s;
  }
`;

export default function Home() {
  // Add styles to head
  React.useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);
    return () => {
      document.head.removeChild(styleSheet);
    };
  }, []);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // State for hamburger menu
  const navigate = useNavigate();

  // Handle file selection
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && ["application/pdf", "image/png", "image/jpeg"].includes(file.type)) {
      setSelectedFile(file);
    } else {
      alert("Please select a PDF, PNG, or JPG file.");
      setSelectedFile(null);
    }
  };

  // Handle file upload (simulated)
  const handleUpload = () => {
    if (!selectedFile) {
      alert("Please select a file to upload.");
      return;
    }
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setShowToast(true);
      // Mock submission data to pass to UploadSuccessPage
      const mockQuestionId = "q125"; // Mock new question ID
      const submissionData = {
        studentId: "abc123",
        inputType: selectedFile.type.startsWith("image") ? "image" : "pdf",
        file: selectedFile.name,
        subject: "Unknown", // Mock subject since it's not provided on this page
        topic: "Unknown", // Mock topic since it's not provided on this page
        notes: "",
      };
      setTimeout(() => {
        navigate("/upload-success", {
          state: { questionId: mockQuestionId, submissionData },
        });
      }, 1500);
    }, 2000); // Simulate a 2-second upload
  };

  return (
    <div className="min-h-screen bg-white text-[#F6931E] font-sans overflow-hidden relative">
  {/* Animated Educational Background Elements */}
  <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        {/* Animated Math Symbols */}
        <div className="absolute top-20 left-[10%] text-6xl text-[#FAC642]/20 animate-float animation-delay-2000">∑</div>
        <div className="absolute top-40 right-[15%] text-7xl text-[#F6931E]/20 animate-float animation-delay-3000">π</div>
        <div className="absolute bottom-40 left-[20%] text-5xl text-[#ED5928]/20 animate-float animation-delay-4000">∫</div>
        <div className="absolute bottom-60 right-[25%] text-6xl text-[#FAC642]/20 animate-float animation-delay-5000">θ</div>
        
        {/* Animated Science Icons */}
        <div className="absolute top-1/4 left-[30%] w-16 h-16 text-[#F6931E]/20 animate-float animation-delay-1000">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L8 8H4l4 6H4l8 8 8-8h-4l4-6h-4z"/></svg>
        </div>
        <div className="absolute top-1/3 right-[20%] w-14 h-14 text-[#ED5928]/20 animate-float animation-delay-3500">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm0 18a8 8 0 118-8 8 8 0 01-8 8z"/></svg>
        </div>

        {/* Subtle gradient overlay (toned down) */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white via-[#FAC642]/5 to-white opacity-30 pointer-events-none"></div>
      </div>

      {/* Sticky Navigation Bar */}
      <Navbar />

      {/* Toast Notification */}
      <section className="relative py-16 px-4 overflow-hidden bg-gray-50">
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Brief Introduction */}
              {/* Brief Introduction (simplified) */}
              <div className="bg-white p-8">
                <h1 className="text-4xl font-bold mb-4 text-[#ED5928]">
                  Personalized Academic Support
                </h1>
                <p className="text-xl mb-6 text-[#F6931E]">
                  Get expert guidance and step-by-step solutions for your academic challenges.
                </p>
                <div className="flex space-x-4">
                  <Link to="/how-it-works" 
                    className="inline-block bg-white text-[#F6931E] border border-[#FAC642] px-6 py-3 rounded-lg text-sm font-semibold hover:bg-[#FAC642]/10 transition-all duration-200">
                    How It Works
                  </Link>
                  <Link to="/login" 
                    className="inline-block bg-[#F6931E] text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-[#ED5928] transition-all duration-200">
                    Sign In
                  </Link>
                </div>
              </div>
              
              {/* Upload Widget */}
              <div className="bg-white rounded-2xl shadow-md border border-[#FAC642]/20 p-8">
                <div className="relative">
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-[#FAC642] to-[#F6931E] rounded-full opacity-10 blur-2xl pointer-events-none"></div>
                  <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-gradient-to-tr from-[#F6931E] to-[#ED5928] rounded-full opacity-10 blur-2xl pointer-events-none"></div>
                <h2 className="text-2xl font-bold mb-6 text-gray-800">
                  Upload Your Question
                </h2>

                <div className="border-2 border-dashed border-gray-300 hover:border-gray-400 rounded-xl p-6 text-center transition-colors duration-200 bg-white/50">
                  <div className="mb-4">
                    <svg className="w-10 h-10 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </div>
                  <p className="text-gray-600 mb-4">Drag & drop or click to select<br/>(JPG, PNG, PDF)</p>
                  <input
                    type="file"
                    accept=".pdf,image/png,image/jpeg"
                    onChange={handleFileChange}
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="inline-block px-6 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-200 border border-gray-200"
                  >
                    Choose File
                  </label>
                  {selectedFile && (
                    <p className="mt-4 text-gray-700 font-medium">Selected: {selectedFile.name}</p>
                  )}
                </div>

                <button
                  onClick={handleUpload}
                  disabled={isUploading || !selectedFile}
                  className="mt-6 w-full bg-gray-800 hover:bg-gray-700 text-white py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center font-semibold shadow-lg hover:shadow-xl disabled:bg-gray-400 disabled:hover:shadow-lg"
                >
                  {isUploading ? (
                    <span className="flex items-center space-x-3">
                      <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      <span>Uploading...</span>
                    </span>
                  ) : (
                    <span className="flex items-center space-x-2">
                      <span>Get Solution</span>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integrated Learning Platforms Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8 text-[#ED5928]">
            Explore Our Integrated Learning Platforms
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* STEMQuiz Platform */}
            <div className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border border-[#FAC642]/20 bg-white">
              <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-[#FAC642] to-[#F6931E] opacity-10 blur-2xl transform transition-transform duration-500 pointer-events-none"></div>
              <div className="p-8 relative z-10">
                <h3 className="text-2xl font-bold text-[#F6931E] mb-4">STEMQuiz Portal</h3>
                <p className="text-gray-700 mb-6">Test your knowledge with subject-specific quizzes and mock exams. Track your progress and compete on leaderboards!</p>
                <ul className="text-gray-600 mb-6 space-y-2">
                  <li className="flex items-center">
                    <svg className="w-5 h-5 mr-2 text-[#FAC642]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
                    </svg>
                    Subject-wise Mock Tests
                  </li>
                  <li className="flex items-center">
                    <svg className="w-5 h-5 mr-2 text-[#FAC642]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
                    </svg>
                    Performance Analytics
                  </li>
                  <li className="flex items-center">
                    <svg className="w-5 h-5 mr-2 text-[#FAC642]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
                    </svg>
                    Global Leaderboards
                  </li>
                </ul>
                <a href="https://stemquiz.com" target="_blank" rel="noopener noreferrer" 
                  className="inline-block bg-gradient-to-r from-[#F6931E] to-[#ED5928] text-white px-6 py-3 rounded-lg font-semibold hover:from-[#ED5928] hover:to-[#F6931E] transition-all duration-300 shadow-md hover:shadow-xl">
                  Launch STEMQuiz
                </a>
              </div>
            </div>

            {/* BOSELab Platform */}
            <div className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border border-[#FAC642]/20 bg-white">
              <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-[#ED5928] to-[#F6931E] opacity-10 blur-2xl transform transition-transform duration-500 pointer-events-none"></div>
              <div className="p-8 relative z-10">
                <h3 className="text-2xl font-bold text-[#F6931E] mb-4">BOSELab Virtual Lab</h3>
                <p className="text-gray-700 mb-6">Experience hands-on digital experiments with real-time data analysis and expert guidance!</p>
                <ul className="text-gray-600 mb-6 space-y-2">
                  <li className="flex items-center">
                    <svg className="w-5 h-5 mr-2 text-[#FAC642]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
                    </svg>
                    Virtual Experiments
                  </li>
                  <li className="flex items-center">
                    <svg className="w-5 h-5 mr-2 text-[#FAC642]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
                    </svg>
                    Data Visualization
                  </li>
                  <li className="flex items-center">
                    <svg className="w-5 h-5 mr-2 text-[#FAC642]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
                    </svg>
                    Expert Guidance
                  </li>
                </ul>
                <a href="https://boselab.com" target="_blank" rel="noopener noreferrer" 
                  className="inline-block bg-gradient-to-r from-[#F6931E] to-[#ED5928] text-white px-6 py-3 rounded-lg font-semibold hover:from-[#ED5928] hover:to-[#F6931E] transition-all duration-300 shadow-md hover:shadow-xl">
                  Enter Virtual Lab
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-12 px-6 bg-gray-50">
        {/* How It Works Section */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold mt-2">Upload Your Homework Problem</h3>
            <p className="text-gray-600">Submit your problem in JPG, PNG, or PDF format.</p>
          </div>
          <div className="text-center">
            <h3 className="text-lg font-semibold mt-2">AI Processes and Analyzes It</h3>
            <p className="text-gray-600">Our AI analyzes your problem instantly.</p>
          </div>
          <div className="text-center">
            <h3 className="text-lg font-semibold mt-2">Step-by-Step Solution</h3>
            <p className="text-gray-600">Receive a detailed solution with clear steps.</p>
          </div>
          <div className="text-center">
            <h3 className="text-lg font-semibold mt-2">Connect with a Live Expert</h3>
            <p className="text-gray-600">Get personalized help from subject experts.</p>
          </div>
        </div>
      </section>

      {/* Feature Highlights / Key Benefits */}
      <section className="py-12 px-6">
        <h2 className="text-3xl font-bold text-center mb-8 text-blue-900">Why Choose Classmate?</h2>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-lg font-semibold mb-2 text-blue-900">AI-Generated Solutions</h3>
            <p className="text-gray-600">Instant answers powered by advanced AI technology.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-lg font-semibold mb-2 text-blue-900">MathJax Rendering</h3>
            <p className="text-gray-600">Clear and professional mathematical formatting.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-lg font-semibold mb-2 text-blue-900">One-on-One Expert Assistance</h3>
            <p className="text-gray-600">Personalized support from subject experts.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-lg font-semibold mb-2 text-blue-900">Secure and Private</h3>
            <p className="text-gray-600">Your data is protected with top security measures.</p>
          </div>
        </div>
      </section>

      {/* Testimonials / Social Proof */}
      <section className="py-12 px-6 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-8 text-blue-900">What Students Say</h2>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <p className="text-gray-600">
              “Classmate helped me ace my math exams with clear AI solutions and expert guidance.”
            </p>
            <p className="mt-2 font-semibold">— Sarah, High School Student</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <p className="text-gray-600">
              “The platform is easy to use, and the step-by-step solutions are a lifesaver.”
            </p>
            <p className="mt-2 font-semibold">— Ravi, College Student</p>
          </div>
        </div>
        <p className="text-center mt-8 text-lg font-semibold text-blue-900">
          10,000+ Problems Solved
        </p>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}