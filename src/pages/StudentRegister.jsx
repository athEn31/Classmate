import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// Yup validation schema (adjusted for text input)
const schema = yup.object({
  fullName: yup.string().required("Full name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  mobile: yup.string().matches(/^\+\d{1,3}\d{10}$/, "Mobile number must include country code (e.g., +919876543210)").required("Mobile number is required"),
  password: yup.string().min(8, "Password must be at least 8 characters").required("Password is required"),
  confirmPassword: yup.string().oneOf([yup.ref("password")], "Passwords must match").required("Confirm password is required"),
  dateOfBirth: yup.string().matches(/^\d{4}-\d{2}-\d{2}$/, "Date of birth must be in YYYY-MM-DD format").required("Date of birth is required"),
  gender: yup.string().nullable(),
  currentGrade: yup.string().required("Current grade is required"),
  curriculum: yup.string().required("Curriculum is required"),
  subjectsInterested: yup.array().min(1, "Select at least one subject").required("Subjects are required"),
  learningStyle: yup.array().min(1, "Select at least one learning style").required("Learning style is required"),
  studyGoals: yup.string().nullable(),
  preferredTime: yup.string().required("Preferred time is required"),
  regionalLanguage: yup.boolean(),
  regionalLanguagePreference: yup.string().when("regionalLanguage", {
    is: true,
    then: (schema) => schema.required("Please select a language"),
    otherwise: (schema) => schema.nullable(),
  }),
  notificationPrefs: yup.array().min(1, "Select at least one notification preference").required("Notification preference is required"),
  referralCode: yup.string().nullable(),
  parentName: yup.string().when("dateOfBirth", {
    is: (dob) => dob && new Date().getFullYear() - new Date(dob).getFullYear() < 18,
    then: (schema) => schema.required("Parent/Guardian name is required for minors"),
    otherwise: (schema) => schema.nullable(),
  }),
  parentContact: yup.string().when("dateOfBirth", {
    is: (dob) => dob && new Date().getFullYear() - new Date(dob).getFullYear() < 18,
    then: (schema) => schema.matches(/^\+\d{1,3}\d{10}$/, "Parent/Guardian contact must include country code").required("Parent/Guardian contact is required for minors"),
    otherwise: (schema) => schema.nullable(),
  }),
  parentEmail: yup.string().email("Invalid email").nullable(),
  aiConsent: yup.boolean().oneOf([true], "You must consent to AI and expert help"),
  studentConfirmation: yup.boolean().oneOf([true], "You must confirm you are registering as a student"),
  termsAgreement: yup.boolean().oneOf([true], "You must agree to the terms"),
}).required();

export default function StudentRegister() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors }, setValue, watch, trigger } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      subjectsInterested: [],
      learningStyle: [],
      regionalLanguage: false,
      notificationPrefs: [],
      aiConsent: false,
      studentConfirmation: false,
      termsAgreement: false,
    },
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log("Form data:", data);
      setShowToast("success");
      setTimeout(() => {
        navigate("/student-dashboard");
      }, 1500);
    } catch (error) {
      setShowToast("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNextStep = async () => {
    const fieldsToValidate = {
      1: ["fullName", "email", "mobile", "password", "confirmPassword", "dateOfBirth", "gender"],
      2: ["currentGrade", "curriculum", "subjectsInterested", "learningStyle"],
      3: ["studyGoals", "preferredTime", "regionalLanguage", "regionalLanguagePreference", "notificationPrefs", "parentName", "parentContact", "parentEmail"],
    };
    const isValid = await trigger(fieldsToValidate[currentStep]);
    if (isValid) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(currentStep - 1);
  };

  const password = watch("password", "");
  const passwordStrength = password.length < 8 ? "Weak" : password.length < 12 ? "Moderate" : "Strong";

  const profilePicture = watch("profilePicture");
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      setValue("profilePicture", file);
    } else {
      alert("Please select a valid image file (JPG, PNG).");
    }
  };

  const dateOfBirth = watch("dateOfBirth");
  const isMinor = dateOfBirth && new Date().getFullYear() - new Date(dateOfBirth).getFullYear() < 18;

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      <nav className="sticky top-0 bg-sky-950 text-white z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="text-xl font-bold">Classmate</Link>
          <div className="hidden md:flex space-x-6">
            <Link to="/" className="hover:text-yellow-600">Home</Link>
            <Link to="/how-it-works" className="hover:text-yellow-600">Tutorials</Link>
            <Link to="/pricing" className="hover:text-yellow-600">Pricing</Link>
            <Link to="/login" className="hover:text-yellow-600">Guidelines</Link>
            <Link to="/login" className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700">
              Login
            </Link>
          </div>
          <button className="md:hidden focus:outline-none" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
            </svg>
          </button>
        </div>
        {isMenuOpen && (
          <div className="md:hidden bg-sky-950 text-white">
            <div className="flex flex-col space-y-4 px-6 py-4">
              <Link to="/" className="hover:text-yellow-600" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/how-it-works" className="hover:text-yellow-600" onClick={() => setIsMenuOpen(false)}>How It Works</Link>
              <Link to="/pricing" className="hover:text-yellow-600" onClick={() => setIsMenuOpen(false)}>Pricing</Link>
              <Link to="/login" className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 text-center" onClick={() => setIsMenuOpen(false)}>
                Login
              </Link>
            </div>
          </div>
        )}
      </nav>

      {showToast && (
        <div className={`fixed top-4 right-4 px-4 py-2 rounded shadow-lg z-50 ${showToast === "success" ? "bg-sky-950 text-white" : "bg-red-500 text-white"}`}>
          <span>{showToast === "success" ? "Registration successful!" : "Registration failed. Please try again."}</span>
        </div>
      )}

      <div className="py-12 px-6">
        <h1 className="text-4xl font-bold text-center mb-8 text-sky-950">Student Registration</h1>
        <div className="max-w-3xl mx-auto">
          <div className="flex justify-between mb-8">
            {["Basic Info", "Educational Details", "Preferences", "Agreements"].map((step, index) => (
              <div key={step} className="flex-1 text-center">
                <div className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center ${currentStep > index + 1 ? "bg-sky-950 text-white" : currentStep === index + 1 ? "bg-yellow-600 text-white" : "bg-gray-300 text-gray-700"}`}>
                  {index + 1}
                </div>
                <p className="mt-2 text-sm">{step}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {currentStep === 1 && (
              <div className="bg-gray-100 p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold mb-4 text-sky-950">Basic Information</h2>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name</label>
                    <input
                      id="fullName"
                      type="text"
                      {...register("fullName")}
                      className="mt-1 w-full p-2 border rounded-lg focus:ring-sky-950 focus:border-sky-950"
                      aria-invalid={errors.fullName ? "true" : "false"}
                    />
                    {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      {...register("email")}
                      className="mt-1 w-full p-2 border rounded-lg focus:ring-sky-950 focus:border-sky-950"
                      aria-invalid={errors.email ? "true" : "false"}
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                  </div>

                  <div>
                    <label htmlFor="mobile" className="block text-sm font-medium text-gray-700">Mobile Number (with country code, e.g., +919876543210)</label>
                    <input
                      id="mobile"
                      type="text"
                      {...register("mobile")}
                      className="mt-1 w-full p-2 border rounded-lg focus:ring-sky-950 focus:border-sky-950"
                      aria-invalid={errors.mobile ? "true" : "false"}
                    />
                    {errors.mobile && <p className="text-red-500 text-sm mt-1">{errors.mobile.message}</p>}
                  </div>

                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                    <div className="relative">
                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        {...register("password")}
                        className="mt-1 w-full p-2 border rounded-lg focus:ring-sky-950 focus:border-sky-950"
                        aria-invalid={errors.password ? "true" : "false"}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-2 top-2 text-gray-600"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                    {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
                    {password && <p className="text-sm mt-1">Strength: {passwordStrength}</p>}
                  </div>

                  <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">Confirm Password</label>
                    <div className="relative">
                      <input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        {...register("confirmPassword")}
                        className="mt-1 w-full p-2 border rounded-lg focus:ring-sky-950 focus:border-sky-950"
                        aria-invalid={errors.confirmPassword ? "true" : "false"}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-2 top-2 text-gray-600"
                        aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                      >
                        {showConfirmPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                    {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>}
                  </div>

                  <div>
                    <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700">Date of Birth (YYYY-MM-DD)</label>
                    <input
                      id="dateOfBirth"
                      type="text"
                      placeholder="YYYY-MM-DD"
                      {...register("dateOfBirth")}
                      className="mt-1 w-full p-2 border rounded-lg focus:ring-sky-950 focus:border-sky-950"
                      aria-invalid={errors.dateOfBirth ? "true" : "false"}
                    />
                    {errors.dateOfBirth && <p className="text-red-500 text-sm mt-1">{errors.dateOfBirth.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Gender (Optional)</label>
                    <div className="mt-1 space-x-4">
                      {["Male", "Female", "Other"].map((option) => (
                        <label key={option} className="inline-flex items-center">
                          <input
                            type="radio"
                            value={option}
                            {...register("gender")}
                            className="focus:ring-sky-950"
                          />
                          <span className="ml-2">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="bg-gray-100 p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold mb-4 text-sky-950">Educational Details</h2>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="currentGrade" className="block text-sm font-medium text-gray-700">Current Class/Grade</label>
                    <select
                      id="currentGrade"
                      {...register("currentGrade")}
                      className="mt-1 w-full p-2 border rounded-lg focus:ring-sky-950 focus:border-sky-950"
                      aria-invalid={errors.currentGrade ? "true" : "false"}
                    >
                      <option value="">Select grade</option>
                      {["6", "7", "8", "9", "10", "11", "12", "Undergraduate", "Postgraduate"].map((grade) => (
                        <option key={grade} value={grade}>{grade}</option>
                      ))}
                    </select>
                    {errors.currentGrade && <p className="text-red-500 text-sm mt-1">{errors.currentGrade.message}</p>}
                  </div>

                  <div>
                    <label htmlFor="curriculum" className="block text-sm font-medium text-gray-700">Board/Curriculum</label>
                    <select
                      id="curriculum"
                      {...register("curriculum")}
                      className="mt-1 w-full p-2 border rounded-lg focus:ring-sky-950 focus:border-sky-950"
                      aria-invalid={errors.curriculum ? "true" : "false"}
                    >
                      <option value="">Select curriculum</option>
                      {["CBSE", "ICSE", "IB", "State Board", "Other"].map((curr) => (
                        <option key={curr} value={curr}>{curr}</option>
                      ))}
                    </select>
                    {errors.curriculum && <p className="text-red-500 text-sm mt-1">{errors.curriculum.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Subjects Interested In</label>
                    <div className="mt-1 space-y-2">
                      {["Mathematics", "Physics", "Chemistry", "Biology", "English", "History", "Computer Science"].map((subject) => (
                        <label key={subject} className="inline-flex items-center mr-4">
                          <input
                            type="checkbox"
                            value={subject}
                            {...register("subjectsInterested")}
                            className="focus:ring-sky-950"
                          />
                          <span className="ml-2">{subject}</span>
                        </label>
                      ))}
                    </div>
                    {errors.subjectsInterested && <p className="text-red-500 text-sm mt-1">{errors.subjectsInterested.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Preferred Learning Style</label>
                    <div className="mt-1 space-y-2">
                      {["AI-only", "Expert help", "Both"].map((style) => (
                        <label key={style} className="inline-flex items-center mr-4">
                          <input
                            type="checkbox"
                            value={style}
                            {...register("learningStyle")}
                            className="focus:ring-sky-950"
                          />
                          <span className="ml-2">{style}</span>
                        </label>
                      ))}
                    </div>
                    {errors.learningStyle && <p className="text-red-500 text-sm mt-1">{errors.learningStyle.message}</p>}
                  </div>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="bg-gray-100 p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold mb-4 text-sky-950">Study Goals and Preferences</h2>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="studyGoals" className="block text-sm font-medium text-gray-700">What are you looking to achieve using our platform? (Optional)</label>
                    <textarea
                      id="studyGoals"
                      {...register("studyGoals")}
                      className="mt-1 w-full p-2 border rounded-lg focus:ring-sky-950 focus:border-sky-950"
                      rows="4"
                    />
                  </div>

                  <div>
                    <label htmlFor="preferredTime" className="block text-sm font-medium text-gray-700">Preferred Time for Doubt Resolution</label>
                    <select
                      id="preferredTime"
                      {...register("preferredTime")}
                      className="mt-1 w-full p-2 border rounded-lg focus:ring-sky-950 focus:border-sky-950"
                      aria-invalid={errors.preferredTime ? "true" : "false"}
                    >
                      <option value="">Select time</option>
                      {["9:00 AM - 12:00 PM", "12:00 PM - 3:00 PM", "3:00 PM - 6:00 PM", "6:00 PM - 9:00 PM", "Flexible"].map((time) => (
                        <option key={time} value={time}>{time}</option>
                      ))}
                    </select>
                    {errors.preferredTime && <p className="text-red-500 text-sm mt-1">{errors.preferredTime.message}</p>}
                  </div>

                  <div>
                    <label className="inline-flex items-center">
                      <input
                        type="checkbox"
                        {...register("regionalLanguage")}
                        className="focus:ring-sky-950"
                      />
                      <span className="ml-2">I prefer assistance in a regional language</span>
                    </label>
                    {watch("regionalLanguage") && (
                      <div className="mt-2">
                        <select
                          {...register("regionalLanguagePreference")}
                          className="mt-1 w-full p-2 border rounded-lg focus:ring-sky-950 focus:border-sky-950"
                          aria-invalid={errors.regionalLanguagePreference ? "true" : "false"}
                        >
                          <option value="">Select language</option>
                          {["Hindi", "Tamil", "Telugu", "Bengali", "Marathi"].map((lang) => (
                            <option key={lang} value={lang}>{lang}</option>
                          ))}
                        </select>
                        {errors.regionalLanguagePreference && <p className="text-red-500 text-sm mt-1">{errors.regionalLanguagePreference.message}</p>}
                      </div>
                    )}
                  </div>

                  <div>
                    <label htmlFor="profilePicture" className="block text-sm font-medium text-gray-700">Profile Picture (Optional)</label>
                    <input
                      id="profilePicture"
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="mt-1 w-full p-2 border rounded-lg focus:ring-sky-950 focus:border-sky-950"
                    />
                    {profilePicture && (
                      <div className="mt-2">
                        <img src={URL.createObjectURL(profilePicture)} alt="Profile Preview" className="max-w-xs rounded-lg" />
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Notification Preferences</label>
                    <div className="mt-1 space-y-2">
                      {["Email", "SMS", "In-app notifications"].map((pref) => (
                        <label key={pref} className="inline-flex items-center mr-4">
                          <input
                            type="checkbox"
                            value={pref}
                            {...register("notificationPrefs")}
                            className="focus:ring-sky-950"
                          />
                          <span className="ml-2">{pref}</span>
                        </label>
                      ))}
                    </div>
                    {errors.notificationPrefs && <p className="text-red-500 text-sm mt-1">{errors.notificationPrefs.message}</p>}
                  </div>

                  {isMinor && (
                    <>
                      <div>
                        <label htmlFor="parentName" className="block text-sm font-medium text-gray-700">Parent/Guardian Name</label>
                        <input
                          id="parentName"
                          type="text"
                          {...register("parentName")}
                          className="mt-1 w-full p-2 border rounded-lg focus:ring-sky-950 focus:border-sky-950"
                          aria-invalid={errors.parentName ? "true" : "false"}
                        />
                        {errors.parentName && <p className="text-red-500 text-sm mt-1">{errors.parentName.message}</p>}
                      </div>

                      <div>
                        <label htmlFor="parentContact" className="block text-sm font-medium text-gray-700">Parent/Guardian Contact Number (with country code)</label>
                        <input
                          id="parentContact"
                          type="text"
                          {...register("parentContact")}
                          className="mt-1 w-full p-2 border rounded-lg focus:ring-sky-950 focus:border-sky-950"
                          aria-invalid={errors.parentContact ? "true" : "false"}
                        />
                        {errors.parentContact && <p className="text-red-500 text-sm mt-1">{errors.parentContact.message}</p>}
                      </div>

                      <div>
                        <label htmlFor="parentEmail" className="block text-sm font-medium text-gray-700">Parent/Guardian Email (Optional)</label>
                        <input
                          id="parentEmail"
                          type="email"
                          {...register("parentEmail")}
                          className="mt-1 w-full p-2 border rounded-lg focus:ring-sky-950 focus:border-sky-950"
                          aria-invalid={errors.parentEmail ? "true" : "false"}
                        />
                        {errors.parentEmail && <p className="text-red-500 text-sm mt-1">{errors.parentEmail.message}</p>}
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="bg-gray-100 p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold mb-4 text-sky-950">Agreements and Final Actions</h2>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="referralCode" className="block text-sm font-medium text-gray-700">Referral Code (Optional)</label>
                    <input
                      id="referralCode"
                      type="text"
                      {...register("referralCode")}
                      className="mt-1 w-full p-2 border rounded-lg focus:ring-sky-950 focus:border-sky-950"
                      placeholder="Have a code from a friend or educator? Enter it here"
                    />
                  </div>

                  <div>
                    <p className="text-sm text-gray-700 mb-2">
                      This platform uses AI to provide instant answers and human experts to explain difficult concepts on request.
                    </p>
                    <label className="inline-flex items-center">
                      <input
                        type="checkbox"
                        {...register("aiConsent")}
                        className="focus:ring-sky-950"
                      />
                      <span className="ml-2">I understand the platform's usage of AI and consent to connect with experts when needed.</span>
                    </label>
                    {errors.aiConsent && <p className="text-red-500 text-sm mt-1">{errors.aiConsent.message}</p>}
                  </div>

                  <div>
                    <label className="inline-flex items-center">
                      <input
                        type="checkbox"
                        {...register("studentConfirmation")}
                        className="focus:ring-sky-950"
                      />
                      <span className="ml-2">I am registering as a student and not an expert.</span>
                    </label>
                    {errors.studentConfirmation && <p className="text-red-500 text-sm mt-1">{errors.studentConfirmation.message}</p>}
                  </div>

                  <div>
                    <label className="inline-flex items-center">
                      <input
                        type="checkbox"
                        {...register("termsAgreement")}
                        className="focus:ring-sky-950"
                      />
                      <span className="ml-2">
                        I agree to the <Link to="/terms" className="text-sky-950 underline">Terms of Service</Link> and{" "}
                        <Link to="/privacy" className="text-sky-950 underline">Privacy Policy</Link>.
                      </span>
                    </label>
                    {errors.termsAgreement && <p className="text-red-500 text-sm mt-1">{errors.termsAgreement.message}</p>}
                  </div>

                  <div className="space-y-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-sky-950 text-white py-2 rounded-lg hover:bg-sky-950 disabled:bg-gray-400 flex items-center justify-center"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center space-x-2">
                          <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                          </svg>
                          <span>Submitting...</span>
                        </span>
                      ) : (
                        "Register as Student"
                      )}
                    </button>

                    <div className="flex space-x-4">
                      <button
                        type="button"
                        className="w-full bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 flex items-center justify-center"
                        onClick={() => alert("Google OAuth not implemented. Please set up Firebase Auth or another OAuth provider.")}
                      >
                        Sign Up with Google
                      </button>
                      <button
                        type="button"
                        className="w-full bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 flex items-center justify-center"
                        onClick={() => alert("Apple OAuth not implemented. Please set up Firebase Auth or another OAuth provider.")}
                      >
                        Sign Up with Apple
                      </button>
                    </div>

                    <div className="text-center">
                      <Link to="/" className="text-sky-950 underline">Register Later (Continue as Guest)</Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="bg-gray-300 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-400"
                >
                  Previous
                </button>
              )}
              {currentStep < 4 && (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="bg-sky-950 text-white px-6 py-2 rounded-lg hover:bg-sky-950 ml-auto"
                >
                  Next
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <footer className="bg-sky-950 text-white py-6 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center">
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
    </div>
  );
}