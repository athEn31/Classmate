import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { VideoCameraIcon, ChatBubbleLeftIcon, MicrophoneIcon, BellIcon, UserIcon } from "@heroicons/react/24/outline";
import { format, parseISO, differenceInMinutes, differenceInSeconds } from "date-fns";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function StudentDashboard() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [aiSolutions, setAiSolutions] = useState([]);
  const [upcomingSessions, setUpcomingSessions] = useState([]);
  const [pastSessions, setPastSessions] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterSubjectAI, setFilterSubjectAI] = useState("");
  const [filterDateAI, setFilterDateAI] = useState("");
  const [filterStatusAI, setFilterStatusAI] = useState("");
  const [filterDatePast, setFilterDatePast] = useState("");
  const [filterSubjectPast, setFilterSubjectPast] = useState("");
  const [filterRatingPast, setFilterRatingPast] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date());
  const navigate = useNavigate();

  // Mock student profile data
  const studentProfile = {
    name: "Ananya Sharma",
    questionsSolved: 45,
    sessionsAttended: 12,
    timeSpentLearning: 18, // hours
  };

  // Mock data for AI solutions, sessions, notifications, and learning stats
  useEffect(() => {
    // Mock AI solutions
    const mockAiSolutions = [
      {
        id: "ai1",
        subject: "Physics",
        topic: "Quantum Mechanics",
        problem: "What is the Heisenberg Uncertainty Principle?",
        solution: "The Heisenberg Uncertainty Principle states that you cannot simultaneously know the exact position and momentum of a particle. Mathematically, Δx * Δp ≥ ħ/2.",
        submissionTime: "2025-06-14T10:00:00",
        status: "Solved",
      },
      {
        id: "ai2",
        subject: "Mathematics",
        topic: "Calculus",
        problem: "Find the derivative of f(x) = x^2 + 3x + 2.",
        solution: "The derivative is f'(x) = 2x + 3.",
        submissionTime: "2025-06-13T15:30:00",
        status: "Flagged",
      },
    ];
    setAiSolutions(mockAiSolutions);

    // Mock upcoming sessions
    const mockUpcomingSessions = [
      {
        id: "upcoming1",
        sessionId: "SESS004",
        date: "2025-06-15T19:00:00", // Today at 7:00 PM IST
        duration: "30 mins",
        subject: "Physics",
        topic: "Electromagnetism",
        expertName: "Dr. Anjali Gupta",
        mode: "video",
      },
      {
        id: "upcoming2",
        sessionId: "SESS005",
        date: "2025-06-16T09:00:00",
        duration: "1 hour",
        subject: "Mathematics",
        topic: "Algebra",
        expertName: "Prof. Michael Brown",
        mode: "chat",
      },
    ];
    setUpcomingSessions(mockUpcomingSessions);

    // Mock past sessions
    const mockPastSessions = [
      {
        id: "past1",
        date: "2025-06-10T14:00:00",
        subject: "Mathematics",
        topic: "Calculus",
        duration: "1 hour",
        expertName: "Prof. Michael Brown",
        feedback: "Great session, very clear explanation!",
        rating: 4.5,
      },
      {
        id: "past2",
        date: "2025-06-05T10:00:00",
        subject: "Physics",
        topic: "Mechanics",
        duration: "30 mins",
        expertName: "Dr. Anjali Gupta",
        feedback: null,
        rating: null,
      },
    ];
    setPastSessions(mockPastSessions);

    // Mock notifications
    const mockNotifications = [
      {
        id: "notif1",
        message: "Your session with Dr. Anjali Gupta starts in 15 minutes.",
        timestamp: "2025-06-15T18:45:00",
      },
      {
        id: "notif2",
        message: "Expert feedback available for your last session.",
        timestamp: "2025-06-10T15:00:00",
      },
    ];
    setNotifications(mockNotifications);

    // Update current time every second for countdown
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Mock learning stats data for chart
  const learningStatsData = [
    { subject: "Physics", questionsSolved: 15 },
    { subject: "Mathematics", questionsSolved: 20 },
    { subject: "Chemistry", questionsSolved: 10 },
  ];

  // Filter AI solutions
  const filteredAiSolutions = aiSolutions.filter((solution) => {
    const matchesSearch =
      solution.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      solution.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      solution.problem.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = filterSubjectAI ? solution.subject === filterSubjectAI : true;
    const matchesDate = filterDateAI
      ? format(parseISO(solution.submissionTime), "yyyy-MM-dd") === filterDateAI
      : true;
    const matchesStatus = filterStatusAI ? solution.status === filterStatusAI : true;
    return matchesSearch && matchesSubject && matchesDate && matchesStatus;
  });

  // Filter past sessions
  const filteredPastSessions = pastSessions.filter((session) => {
    const matchesDate = filterDatePast
      ? format(parseISO(session.date), "yyyy-MM-dd") === filterDatePast
      : true;
    const matchesSubject = filterSubjectPast ? session.subject === filterSubjectPast : true;
    const matchesRating = filterRatingPast
      ? session.rating === parseFloat(filterRatingPast)
      : true;
    return matchesDate && matchesSubject && matchesRating;
  });

  // Calculate countdown for upcoming sessions
  const getCountdown = (sessionDate) => {
    const sessionTime = parseISO(sessionDate);
    const diffInSeconds = differenceInSeconds(sessionTime, currentTime);
    if (diffInSeconds <= 0) return "Now";
    const hours = Math.floor(diffInSeconds / 3600);
    const minutes = Math.floor((diffInSeconds % 3600) / 60);
    const seconds = diffInSeconds % 60;
    return `${hours}h ${minutes}m ${seconds}s`;
  };

  // Handle join session
  const handleJoinSession = async (sessionId) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      toast.success("Session joined!");
    } catch (error) {
      toast.error("Failed to join session");
    }
  };

  // Handle request expert help from AI solution
  const handleRequestExpertHelp = (solution) => {
    navigate("/request-expert", {
      state: {
        subject: solution.subject,
        topic: solution.topic,
        problem: solution.problem,
      },
    });
  };

  // Handle rebook expert
  const handleRebookExpert = (session) => {
    navigate("/request-expert", {
      state: {
        subject: session.subject,
        topic: session.topic,
        expertName: session.expertName,
      },
    });
  };

  // Handle dismiss notification
  const handleDismissNotification = (id) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id));
    toast.info("Notification dismissed.");
  };

  // Handle logout
  const handleLogout = () => {
    toast.success("Logged out successfully!");
    setTimeout(() => navigate("/login"), 1500);
  };

  // Icons for session modes
  const getModeIcon = (mode) => {
    switch (mode) {
      case "video":
        return <VideoCameraIcon className="h-5 w-5 mr-2" />;
      case "chat":
        return <ChatBubbleLeftIcon className="h-5 w-5 mr-2" />;
      case "audio":
        return <MicrophoneIcon className="h-5 w-5 mr-2" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Toast Container */}
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />

      {/* Sticky Navigation Bar */}
      <nav className="sticky top-0 bg-sky-950 text-white z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="text-xl font-bold">Classmate</Link>
          <div className="hidden md:flex space-x-6 items-center">
            <span>Hello, {studentProfile.name}!</span>
            <div className="relative">
              <button className="flex items-center focus:outline-none">
                <BellIcon className="h-6 w-6" />
                {notifications.length > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full h-5 w-5 flex items-center justify-center text-xs">
                    {notifications.length}
                  </span>
                )}
              </button>
            </div>
            <div className="relative">
              <button
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                className="flex items-center focus:outline-none"
              >
                <UserIcon className="h-6 w-6" />
              </button>
              {isProfileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-lg shadow-lg">
                  <Link
                    to="/student-profile"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setIsProfileDropdownOpen(false)}
                  >
                    Edit Profile
                  </Link>
                  <button
                    onClick={() => {
                      toast.info("Settings page will be implemented later.");
                      setIsProfileDropdownOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Settings
                  </button>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsProfileDropdownOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
          <button className="md:hidden focus:outline-none" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
            </svg>
          </button>
        </div>
        {isMenuOpen && (
          <div className="md:hidden bg-blue-900 text-white">
            <div className="flex flex-col space-y-4 px-6 py-4">
              <span>Hello, {studentProfile.name}!</span>
              <div className="relative">
                <button className="flex items-center">
                  <BellIcon className="h-6 w-6" />
                  {notifications.length > 0 && (
                    <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full h-5 w-5 flex items-center justify-center text-xs">
                      {notifications.length}
                    </span>
                  )}
                </button>
              </div>
              <Link to="/student-profile" className="hover:text-yellow-600" onClick={() => setIsMenuOpen(false)}>Edit Profile</Link>
              <button
                onClick={() => {
                  toast.info("Settings page will be implemented later.");
                  setIsMenuOpen(false);
                }}
                className="hover:text-yellow-600 text-left"
              >
                Settings
              </button>
              <button
                onClick={() => {
                  handleLogout();
                  setIsMenuOpen(false);
                }}
                className="hover:text-yellow-600 text-left"
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <div className="py-12 px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Request Expert Help Quick Access */}
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-gray-600">
            <h2 className="text-2xl font-semibold text-blue-900 mb-4">Request Expert Help</h2>
            <button
              onClick={() => navigate("/request-expert")}
              className="py-2 px-4 bg-gray-600 text-white rounded-lg hover:bg-blue-600"
            >
              + Request Help
            </button>
          </div>

          {/* AI Solution History */}
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-gray-600">
            <h2 className="text-2xl font-semibold text-blue-900 mb-4">AI Solution History</h2>
            {/* Filters */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 mb-4">
              <input
                type="text"
                placeholder="Search by subject, topic, or problem..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border border-gray-300 rounded-lg p-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-1/3"
              />
              <select
                value={filterSubjectAI}
                onChange={(e) => setFilterSubjectAI(e.target.value)}
                className="border border-gray-300 rounded-lg p-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-1/4"
              >
                <option value="">All Subjects</option>
                <option value="Physics">Physics</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Chemistry">Chemistry</option>
              </select>
              <input
                type="date"
                value={filterDateAI}
                onChange={(e) => setFilterDateAI(e.target.value)}
                className="border border-gray-300 rounded-lg p-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-1/4"
              />
              <select
                value={filterStatusAI}
                onChange={(e) => setFilterStatusAI(e.target.value)}
                className="border border-gray-300 rounded-lg p-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-1/4"
              >
                <option value="">All Statuses</option>
                <option value="Solved">Solved</option>
                <option value="Flagged">Flagged</option>
              </select>
            </div>
            {/* Solutions List */}
            {filteredAiSolutions.length === 0 ? (
              <p className="text-gray-600">No AI solutions found.</p>
            ) : (
              <div className="space-y-4">
                {filteredAiSolutions.map((solution) => (
                  <div key={solution.id} className="border rounded-lg p-4">
                    <p><strong>Subject:</strong> {solution.subject}</p>
                    <p><strong>Topic:</strong> {solution.topic}</p>
                    <p><strong>Problem:</strong> {solution.problem}</p>
                    <p><strong>Solution:</strong> {solution.solution}</p>
                    <p><strong>Submitted:</strong> {format(parseISO(solution.submissionTime), "d MMMM yyyy, h:mm a")}</p>
                    <p><strong>Status:</strong> {solution.status}</p>
                    <button
                      onClick={() => handleRequestExpertHelp(solution)}
                      className="mt-2 py-2 px-4 bg-gray-600 text-white rounded-lg hover:bg-blue-600"
                    >
                      Need Expert Help?
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Upcoming Sessions */}
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-gray-600">
            <h2 className="text-2xl font-semibold text-blue-900 mb-4">Upcoming Sessions</h2>
            {upcomingSessions.length === 0 ? (
              <p className="text-gray-600">No upcoming sessions scheduled.</p>
            ) : (
              <div className="space-y-4">
                {upcomingSessions.map((session) => {
                  const sessionTime = parseISO(session.date);
                  const minutesUntilSession = differenceInMinutes(sessionTime, currentTime);
                  const isWithin10Mins = minutesUntilSession <= 10 && minutesUntilSession >= 0;
                  const status = minutesUntilSession > 10 ? "Scheduled" : isWithin10Mins ? "Starting Soon" : "Now";
                  return (
                    <div key={session.id} className="border rounded-lg p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p><strong>Session ID:</strong> {session.sessionId}</p>
                        <p><strong>Subject:</strong> {session.subject}</p>
                        <p><strong>Topic:</strong> {session.topic}</p>
                        <p><strong>Expert:</strong> {session.expertName}</p>
                        <p><strong>Time:</strong> {format(sessionTime, "d MMMM yyyy, h:mm a")}</p>
                        <p>
                          <strong>Countdown:</strong>{" "}
                          <span className={isWithin10Mins ? "text-red-600 font-semibold" : "text-gray-700"}>
                            {getCountdown(session.date)}
                          </span>
                        </p>
                        <p><strong>Duration:</strong> {session.duration}</p>
                        <p className="flex items-center">
                          <strong>Mode:</strong> 
                          {getModeIcon(session.mode)}
                          {session.mode.charAt(0).toUpperCase() + session.mode.slice(1)} Session
                        </p>
                        <p><strong>Status:</strong> {status}</p>
                      </div>
                      {isWithin10Mins && (
                        <button
                          onClick={() => handleJoinSession(session.id)}
                          className="mt-4 sm:mt-0 py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                        >
                          Join Session
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Past Sessions */}
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-gray-600">
            <h2 className="text-2xl font-semibold text-blue-900 mb-4">Past Sessions</h2>
            {/* Filters */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 mb-4">
              <input
                type="date"
                value={filterDatePast}
                onChange={(e) => setFilterDatePast(e.target.value)}
                className="border border-gray-300 rounded-lg p-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-1/3"
              />
              <select
                value={filterSubjectPast}
                onChange={(e) => setFilterSubjectPast(e.target.value)}
                className="border border-gray-300 rounded-lg p-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-1/3"
              >
                <option value="">All Subjects</option>
                <option value="Physics">Physics</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Chemistry">Chemistry</option>
              </select>
              <select
                value={filterRatingPast}
                onChange={(e) => setFilterRatingPast(e.target.value)}
                className="border border-gray-300 rounded-lg p-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-1/3"
              >
                <option value="">All Ratings</option>
                <option value="4.5">4.5★</option>
                <option value="5">5★</option>
              </select>
            </div>
            {/* Sessions List */}
            {filteredPastSessions.length === 0 ? (
              <p className="text-gray-600">No past sessions found.</p>
            ) : (
              <div className="space-y-4">
                {filteredPastSessions.map((session) => (
                  <div key={session.id} className="border rounded-lg p-4">
                    <p><strong>Date:</strong> {format(parseISO(session.date), "d MMMM yyyy, h:mm a")}</p>
                    <p><strong>Subject:</strong> {session.subject}</p>
                    <p><strong>Topic:</strong> {session.topic}</p>
                    <p><strong>Duration:</strong> {session.duration}</p>
                    <p><strong>Expert:</strong> {session.expertName}</p>
                    <p><strong>Feedback:</strong> {session.feedback || "Not provided"}</p>
                    <p><strong>Rating:</strong> {session.rating ? `${session.rating}★` : "Not rated"}</p>
                    <button
                      onClick={() => handleRebookExpert(session)}
                      className="mt-2 py-2 px-4 bg-gray-600 text-white rounded-lg hover:bg-blue-600"
                    >
                      Rebook Expert
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Learning Analytics & Stats */}
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-gray-600">
            <h2 className="text-2xl font-semibold text-blue-900 mb-4">Learning Analytics</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className="p-4 border rounded-lg">
                <h3 className="text-lg font-semibold text-gray-700">Questions Solved This Week</h3>
                <p className="mt-2 text-2xl font-bold text-blue-900">{studentProfile.questionsSolved}</p>
              </div>
              <div className="p-4 border rounded-lg">
                <h3 className="text-lg font-semibold text-gray-700">Sessions Attended</h3>
                <p className="mt-2 text-2xl font-bold text-blue-900">{studentProfile.sessionsAttended}</p>
              </div>
              <div className="p-4 border rounded-lg">
                <h3 className="text-lg font-semibold text-gray-700">Most Practiced Subjects</h3>
                <p className="mt-2 text-2xl font-bold text-blue-900">Physics, Mathematics</p>
              </div>
              <div className="p-4 border rounded-lg">
                <h3 className="text-lg font-semibold text-gray-700">Time Spent Learning</h3>
                <p className="mt-2 text-2xl font-bold text-blue-900">{studentProfile.timeSpentLearning}h</p>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Questions Solved per Subject</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={learningStatsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="subject" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="questionsSolved" fill="#2563eb" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Notifications Feed */}
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-gray-600">
            <h2 className="text-2xl font-semibold text-blue-900 mb-4">Notifications</h2>
            {notifications.length === 0 ? (
              <p className="text-gray-600">No notifications.</p>
            ) : (
              <div className="space-y-4">
                {notifications.map((notif) => (
                  <div key={notif.id} className="border rounded-lg p-4 flex justify-between items-center">
                    <div>
                      <p>{notif.message}</p>
                      <p className="text-sm text-gray-500">
                        {format(parseISO(notif.timestamp), "d MMMM yyyy, h:mm a")}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDismissNotification(notif.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      Dismiss
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-gray-600">
            <h2 className="text-2xl font-semibold text-blue-900 mb-4">Quick Links</h2>
            <div className="flex flex-col sm:flex-row sm:space-x-4">
              <Link
                to="/student-profile"
                className="py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 mb-2 sm:mb-0"
              >
                Profile Settings
              </Link>
              <button
                onClick={() => toast.info("Change Password page will be implemented later.")}
                className="py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 mb-2 sm:mb-0"
              >
                Change Password
              </button>
              <button
                onClick={() => toast.info("Help Center will be implemented later.")}
                className="py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 mb-2 sm:mb-0"
              >
                Help Center
              </button>
              <button
                onClick={() => toast.info("Contact Support will be implemented later.")}
                className="py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                Contact Support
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
            <Link to="/privacy" className="hover:underline">Privacy Policy</Link>
            <Link to="/terms" className="hover:underline">Terms of Use</Link>
            <Link to="/about" className="hover:underline">About</Link>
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