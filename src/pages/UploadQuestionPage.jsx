import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { UserIcon } from "@heroicons/react/24/outline";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDropzone } from "react-dropzone";
import { MathJax, MathJaxContext } from "better-react-mathjax";

export default function UploadQuestionPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Mock auth state
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [inputType, setInputType] = useState("typed"); // typed, image, pdf
  const [uploadedFile, setUploadedFile] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const navigate = useNavigate();

  // Mock user data
  const user = {
    name: "Ananya Sharma",
  };

  // Mock subjects and topics
  const subjects = [
    { value: "Physics", label: "Physics", topics: ["Newton's Laws", "Electromagnetism", "Quantum Mechanics"] },
    { value: "Mathematics", label: "Mathematics", topics: ["Calculus", "Algebra", "Geometry"] },
    { value: "Chemistry", label: "Chemistry", topics: ["Organic Chemistry", "Inorganic Chemistry", "Physical Chemistry"] },
  ];

  // Check login status (mocked)
  useEffect(() => {
    const mockToken = localStorage.getItem("mockToken");
    setIsLoggedIn(!!mockToken);
  }, []);

  // Form validation schema with Yup
  const validationSchema = Yup.object({
    questionText: Yup.string().when("inputType", {
      is: "typed",
      then: Yup.string().required("Question text is required when typing"),
      otherwise: Yup.string(),
    }),
    subject: Yup.string().required("Subject is required"),
    topic: Yup.string().required("Topic is required"),
    notes: Yup.string(),
  });

  // Formik form setup
  const formik = useFormik({
    initialValues: {
      inputType: "typed",
      questionText: "",
      file: null,
      subject: "",
      topic: "",
      notes: "",
    },
    validationSchema,
    onSubmit: (values) => {
      if (!isLoggedIn) {
        setIsLoginModalOpen(true);
        return;
      }

      // Mock backend submission
      const mockQuestionId = "q124"; // Mock new question ID
      const submissionData = {
        studentId: "abc123",
        inputType: values.inputType,
        questionText: values.inputType === "typed" ? values.questionText : undefined,
        file: values.file ? "mock-file-data" : undefined,
        subject: values.subject,
        topic: values.topic,
        notes: values.notes,
      };

      // Simulate API call
      setTimeout(() => {
        toast.success("Question submitted successfully!", {
          onClose: () => {
            navigate("/upload-success", {
              state: { questionId: mockQuestionId, submissionData },
            });
          },
        });
      }, 1000);
    },
  });

  // Update inputType in formik when it changes
  useEffect(() => {
    formik.setFieldValue("inputType", inputType);
  }, [inputType]);

  // Handle file upload with react-dropzone
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: inputType === "image" 
      ? { "image/jpeg": [".jpg", ".jpeg"], "image/png": [".png"], "image/webp": [".webp"] }
      : { "application/pdf": [".pdf"] },
    maxSize: inputType === "image" ? 5 * 1024 * 1024 : 10 * 1024 * 1024, // 5MB for images, 10MB for PDFs
    onDrop: (acceptedFiles, fileRejections) => {
      if (fileRejections.length > 0) {
        fileRejections.forEach((file) => {
          file.errors.forEach((err) => {
            if (err.code === "file-too-large") {
              toast.error(`File is too large. Max size is ${inputType === "image" ? "5MB" : "10MB"}.`);
            } else if (err.code === "file-invalid-type") {
              toast.error(`Invalid file type. ${inputType === "image" ? "Only JPG, JPEG, PNG, and WEBP are allowed." : "Only PDF is allowed."}`);
            } else {
              toast.error(err.message);
            }
          });
        });
        return;
      }

      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        setUploadedFile(file);
        formik.setFieldValue("file", file);

        // Generate preview for images
        if (inputType === "image") {
          const reader = new FileReader();
          reader.onloadend = () => {
            setPreviewImage(reader.result);
          };
          reader.readAsDataURL(file);
        } else {
          setPreviewImage(null); // Clear image preview for PDFs
        }
      }
    },
    multiple: false,
  });

  // Handle subject change to update topics
  const handleSubjectChange = (e) => {
    const subject = e.target.value;
    formik.setFieldValue("subject", subject);
    formik.setFieldValue("topic", ""); // Reset topic when subject changes
  };

  // Handle login redirect
  const handleLoginRedirect = () => {
    setIsLoginModalOpen(false);
    navigate("/login", { state: { from: "/upload-question" } });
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
              <p className="mb-4">Please login to submit a question.</p>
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
            <h1 className="text-3xl font-bold text-blue-900">Upload Your Question</h1>

            {/* Form */}
            <form onSubmit={formik.handleSubmit} className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
              {/* Input Method Selection */}
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-2">Select Input Method</h2>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="inputType"
                      value="typed"
                      checked={inputType === "typed"}
                      onChange={() => {
                        setInputType("typed");
                        setUploadedFile(null);
                        setPreviewImage(null);
                        formik.setFieldValue("file", null);
                      }}
                      className="mr-2"
                    />
                    Type
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="inputType"
                      value="image"
                      checked={inputType === "image"}
                      onChange={() => {
                        setInputType("image");
                        formik.setFieldValue("questionText", "");
                      }}
                      className="mr-2"
                    />
                    Upload Image
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="inputType"
                      value="pdf"
                      checked={inputType === "pdf"}
                      onChange={() => {
                        setInputType("pdf");
                        formik.setFieldValue("questionText", "");
                      }}
                      className="mr-2"
                    />
                    Upload PDF
                  </label>
                </div>
              </div>

              {/* Question Input */}
              <div className="mb-6">
                {inputType === "typed" ? (
                  <div>
                    <label htmlFor="questionText" className="block text-gray-800 font-semibold mb-2">
                      Type Your Question
                    </label>
                    <textarea
                      id="questionText"
                      name="questionText"
                      value={formik.values.questionText}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      placeholder="Enter your question here (e.g., Solve for x: 2x + 3 = 7 or use LaTeX like \\( x^2 + 3x + 2 \\))"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      rows="5"
                    />
                    {formik.touched.questionText && formik.errors.questionText ? (
                      <p className="text-red-500 text-sm mt-1">{formik.errors.questionText}</p>
                    ) : null}
                  </div>
                ) : (
                  <div>
                    <label className="block text-gray-800 font-semibold mb-2">
                      Upload {inputType === "image" ? "Image" : "PDF"}
                    </label>
                    <div
                      {...getRootProps()}
                      className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer ${
                        isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300"
                      }`}
                    >
                      <input {...getInputProps()} />
                      {isDragActive ? (
                        <p className="text-blue-500">Drop the file here...</p>
                      ) : (
                        <p className="text-gray-600">
                          Drag & drop {inputType === "image" ? "an image" : "a PDF"} here, or click to select a file
                          <br />
                          (Max size: {inputType === "image" ? "5MB" : "10MB, 3 pages"})
                        </p>
                      )}
                    </div>
                    {uploadedFile && (
                      <p className="mt-2 text-gray-600">Uploaded: {uploadedFile.name}</p>
                    )}
                  </div>
                )}
              </div>

              {/* Subject and Topic Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label htmlFor="subject" className="block text-gray-800 font-semibold mb-2">
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formik.values.subject}
                    onChange={(e) => {
                      handleSubjectChange(e);
                      formik.handleChange(e);
                    }}
                    onBlur={formik.handleBlur}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select a subject</option>
                    {subjects.map((subject) => (
                      <option key={subject.value} value={subject.value}>
                        {subject.label}
                      </option>
                    ))}
                  </select>
                  {formik.touched.subject && formik.errors.subject ? (
                    <p className="text-red-500 text-sm mt-1">{formik.errors.subject}</p>
                  ) : null}
                </div>
                <div>
                  <label htmlFor="topic" className="block text-gray-800 font-semibold mb-2">
                    Topic
                  </label>
                  <select
                    id="topic"
                    name="topic"
                    value={formik.values.topic}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    disabled={!formik.values.subject}
                  >
                    <option value="">Select a topic</option>
                    {formik.values.subject &&
                      subjects
                        .find((s) => s.value === formik.values.subject)
                        ?.topics.map((topic) => (
                          <option key={topic} value={topic}>
                            {topic}
                          </option>
                        ))}
                  </select>
                  {formik.touched.topic && formik.errors.topic ? (
                    <p className="text-red-500 text-sm mt-1">{formik.errors.topic}</p>
                  ) : null}
                </div>
              </div>

              {/* Optional Notes */}
              <div className="mb-6">
                <label htmlFor="notes" className="block text-gray-800 font-semibold mb-2">
                  Additional Notes for Expert (Optional)
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formik.values.notes}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="E.g., I'm confused about the product rule, please explain in detail."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  rows="3"
                />
              </div>

              {/* Preview Section */}
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-2">Question Preview</h2>
                <div className="border p-4 rounded-lg bg-gray-50">
                  {inputType === "typed" && formik.values.questionText ? (
                    <MathJax>{formik.values.questionText}</MathJax>
                  ) : inputType === "image" && previewImage ? (
                    <img src={previewImage} alt="Uploaded question" className="max-w-full h-auto rounded-lg" />
                  ) : inputType === "pdf" && uploadedFile ? (
                    <p className="text-gray-600">PDF Preview: {uploadedFile.name} (Mocked preview, 1 page)</p>
                  ) : (
                    <p className="text-gray-600">No preview available. Please type or upload a question.</p>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={formik.isSubmitting || !formik.isValid}
                className={`w-full py-3 px-4 rounded-lg text-white ${
                  formik.isSubmitting || !formik.isValid
                    ? "bg-blue-300 cursor-not-allowed"
                    : "bg-blue-500 hover:bg-blue-600"
                }`}
              >
                {formik.isSubmitting ? "Submitting..." : "Submit Question"}
              </button>

              {/* Tip */}
              <p className="mt-4 text-sm text-gray-600 text-center">
                Tip: Use clear images or LaTeX for better AI understanding.
              </p>
            </form>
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
    </MathJaxContext>
  );
}