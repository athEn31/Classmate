import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import HowItWorks from "./pages/HowItWorks";
import Pricing from "./pages/Pricing";
import Login from "./pages/Login";
import StudentRegister from "./pages/StudentRegister";
import ExpertRegister from "./pages/ExpertRegister";
import StudentProfile from "./pages/StudentProfile";
import ExpertProfile from "./pages/ExpertProfile";
import StudentDashboard from "./pages/StudentDashboard";
import ExpertDashboard from "./pages/ExpertDashboard";
import ForgotPassword from "./pages/ForgotPassword";
import RequestExpert from "./pages/RequestExpert";
import SolutionPage from "./pages/SolutionPage";
import UploadQuestionPage from "./pages/UploadQuestionPage";
import UploadSuccessPage from "./pages/UploadSuccessPage";
import ExpertGuidelinesPage from "./pages/ExpertGuidelinesPage";
import LiveTutoringSessionPage from "./pages/LiveTutoringSessionPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register-student" element={<StudentRegister />} />
        <Route path="/register-expert" element={<ExpertRegister />} />
        <Route path="/student-profile" element={<StudentProfile />} />
        <Route path="/expert-profile" element={<ExpertProfile />} />
        <Route path="/dashboard/student" element={<StudentDashboard />} />
        <Route path="/expert-dashboard" element={<ExpertDashboard />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/request-expert" element={<RequestExpert />} />
        <Route path="/solution/:id" element={<SolutionPage />} />
        <Route path="/upload-question" element={<UploadQuestionPage />} />
        <Route path="/upload-success" element={<UploadSuccessPage />} />
        <Route path="/expert-guidelines" element={<ExpertGuidelinesPage />} />
        <Route path="/live-session" element={<LiveTutoringSessionPage />} />
        <Route path="*" element={<div className="min-h-screen flex items-center justify-center">404 - Page Not Found</div>} />
      </Routes>
    </Router>
  );
}