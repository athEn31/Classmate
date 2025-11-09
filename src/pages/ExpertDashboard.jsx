import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { VideoCameraIcon, ChatBubbleLeftIcon, MicrophoneIcon, CalendarIcon, ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import { format, parseISO, differenceInMinutes, differenceInSeconds } from "date-fns";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function ExpertDashboard() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [sessions, setSessions] = useState([]);
  const [upcomingSessions, setUpcomingSessions] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterSubject, setFilterSubject] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date());
  const navigate = useNavigate();

  // Mock expert profile data
  const expertProfile = {
    name: "Dr. Anjali Gupta",
    totalSessions: 152,
    totalEarnings: 12400,
    avgRating: 4.85,
    hoursTaught: 72,
  };

  // Mock data for sessions, upcoming sessions, and earnings
  useEffect(() => {
    // Mock session history
    const mockSessions = [
      {
        id: "sess1",
        sessionId: "SESS001",
        date: "2025-06-14T17:30:00",
        duration: "45 mins",
        studentName: "Amit Sharma",
        subject: "Physics",
        topic: "Quantum Mechanics",
        earnings: 300,
        status: "Completed",
      },
      {
        id: "sess2",
        sessionId: "SESS002",
        date: "2025-06-10T14:00:00",
        duration: "1 hour",
        studentName: "Priya Singh",
        subject: "Mathematics",
        topic: "Calculus",
        earnings: 400,
        status: "Completed",
      },
      {
        id: "sess3",
        sessionId: "SESS003",
        date: "2025-06-05T10:00:00",
        duration: "30 mins",
        studentName: "Rahul Verma",
        subject: "Chemistry",
        topic: "Organic Chemistry",
        earnings: 200,
        status: "Cancelled",
      },
    ];
    setSessions(mockSessions);

    // Mock upcoming sessions
    const mockUpcomingSessions = [
      {
        id: "upcoming1",
        sessionId: "SESS004",
        date: "2025-06-15T18:00:00", // Today at 6:00 PM IST
        duration: "30 mins",
        studentName: "Neha Kapoor",
        subject: "Physics",
        topic: "Electromagnetism",
        mode: "video",
      },
      {
        id: "upcoming2",
        sessionId: "SESS005",
        date: "2025-06-16T09:00:00",
        duration: "1 hour",
        studentName: "Siddharth Jain",
        subject: "Mathematics",
        topic: "Algebra",
        mode: "chat",
      },
    ];
    setUpcomingSessions(mockUpcomingSessions);

    // Update current time every second for countdown
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Mock earnings data for chart
  const earningsData = [
    { month: "Jan", earnings: 1000 },
    { month: "Feb", earnings: 1200 },
    { month: "Mar", earnings: 800 },
    { month: "Apr", earnings: 1500 },
    { month: "May", earnings: 1100 },
    { month: "Jun", earnings: 1400 },
  ];

  // Filter sessions based on search and filters
  const filteredSessions = sessions.filter((session) => {
    const matchesSearch =
      session.sessionId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDate = filterDate
      ? format(parseISO(session.date), "yyyy-MM-dd") === filterDate
      : true;
    const matchesStatus = filterStatus ? session.status === filterStatus : true;
    const matchesSubject = filterSubject ? session.subject === filterSubject : true;
    return matchesSearch && matchesDate && matchesStatus && matchesSubject;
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
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 500));
      toast.success("Session joined!");
      // In a real app, redirect to a session page or open a video/chat interface
    } catch (error) {
      toast.error("Failed to join session");
    }
  };

  // Mock export function
  const handleExport = () => {
    toast.info("Export functionality will be implemented with backend.");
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
            <Link to="#upcoming-sessions" className="hover:text-yellow-600">Notifications</Link>
            <button onClick={handleLogout} className="hover:text-yellow-600">Logout</button>
            <button onClick={handleLogout} className="hover:text-yellow-600">Profile</button>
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
              <span>Welcome, {expertProfile.name}</span>
              <Link to="/expert-profile" className="hover:text-yellow-600" onClick={() => setIsMenuOpen(false)}>Profile</Link>
              <Link to="#upcoming-sessions" className="hover:text-yellow-600" onClick={() => setIsMenuOpen(false)}>Upcoming Sessions</Link>
              <button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className="hover:text-yellow-600 text-left">Logout</button>
            </div>
          </div>
        )}
      </nav>

    {/* Main Content */}
        <div className="text-center mt-6 mb-9">
            <h1 className="text-4xl font-bold text-sky-950">Welcome {expertProfile.name}</h1>
            <p className="mt-2 text-lg text-gray-600">AI-powered learning + human guidance</p>
          </div>
        <div className="py-12 px-6">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
              <h3 className="text-lg font-semibold text-gray-700">Total Sessions Taken</h3>
              <p className="mt-2 text-3xl font-bold text-blue-900">{expertProfile.totalSessions}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
              <h3 className="text-lg font-semibold text-gray-700">Total Earnings</h3>
              <p className="mt-2 text-3xl font-bold text-blue-900">₹{expertProfile.totalEarnings.toLocaleString()}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
              <h3 className="text-lg font-semibold text-gray-700">Avg. Session Rating</h3>
              <p className="mt-2 text-3xl font-bold text-blue-900">{expertProfile.avgRating}★</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
              <h3 className="text-lg font-semibold text-gray-700">Hours Taught (This Month)</h3>
              <p className="mt-2 text-3xl font-bold text-blue-900">{expertProfile.hoursTaught}h</p>
            </div>
          </div>

          {/* Upcoming Sessions */}
          <div id="upcoming-sessions" className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
            <h2 className="text-2xl font-semibold text-blue-900 mb-4">Upcoming Sessions</h2>
            {upcomingSessions.length === 0 ? (
              <p className="text-gray-600">No upcoming sessions scheduled.</p>
            ) : (
              <div className="space-y-4">
                {upcomingSessions.slice(0, 3).map((session) => {
                  const sessionTime = parseISO(session.date);
                  const minutesUntilSession = differenceInMinutes(sessionTime, currentTime);
                  const isWithin10Mins = minutesUntilSession <= 10 && minutesUntilSession >= 0;
                  return (
                    <div key={session.id} className="border rounded-lg p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p><strong>Session ID:</strong> {session.sessionId}</p>
                        <p><strong>Student:</strong> {session.studentName}</p>
                        <p><strong>Subject:</strong> {session.subject}</p>
                        <p><strong>Topic:</strong> {session.topic}</p>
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
                      </div>
                      {isWithin10Mins && (
                        <button
                          onClick={() => handleJoinSession(session.id)}
                          className="mt-4 sm:mt-0 py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                        >
                          Join Now
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Session History Table */}
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
            <h2 className="text-2xl font-semibold text-blue-900 mb-4">Session History</h2>
            {/* Search and Filters */}
                        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 mb-4">
                          <input
                            type="text"
                            placeholder="Search by session ID, student, or subject..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="border border-gray-300 rounded-lg p-2 focus:ring-green-500 focus:border-green-500 w-full sm:w-1/3"
                          />
                          <input
                            type="date"
                            value={filterDate}
                            onChange={(e) => setFilterDate(e.target.value)}
                            className="border border-gray-300 rounded-lg p-2 focus:ring-green-500 focus:border-green-500 w-full sm:w-1/4"
                          />
                          <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="border border-gray-300 rounded-lg p-2 focus:ring-green-500 focus:border-green-500 w-full sm:w-1/4"
                          >
                            <option value="">All Statuses</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                            <option value="Missed">Missed</option>
                          </select>
                          <select
                            value={filterSubject}
                            onChange={(e) => setFilterSubject(e.target.value)}
                            className="border border-gray-300 rounded-lg p-2 focus:ring-green-500 focus:border-green-500 w-full sm:w-1/4"
                          >
                            <option value="">All Subjects</option>
                            <option value="Physics">Physics</option>
                            <option value="Mathematics">Mathematics</option>
                            <option value="Chemistry">Chemistry</option>
                          </select>
                          <button
                            onClick={handleExport}
                            className="mt-2 sm:mt-0 py-2 px-4 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center"
                          >
                            <ArrowDownTrayIcon className="h-5 w-5 mr-2" />
                            Export
                          </button>
                        </div>
                        {/* Table */}
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-2 text-left">S.No</th>
                    <th className="border p-2 text-left">Session ID</th>
                    <th className="border p-2 text-left">Date</th>
                    <th className="border p-2 text-left">Time</th>
                    <th className="border p-2 text-left">Duration</th>
                    <th className="border p-2 text-left">Student Name</th>
                    <th className="border p-2 text-left">Subject</th>
                    <th className="border p-2 text-left">Topic</th>
                    <th className="border p-2 text-left">Earnings</th>
                    <th className="border p-2 text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSessions.length === 0 ? (
                    <tr>
                      <td colSpan="10" className="border p-2 text-center text-gray-600">
                        No sessions found.
                      </td>
                    </tr>
                  ) : (
                    filteredSessions.map((session, index) => (
                      <tr key={session.id} className="hover:bg-gray-50">
                        <td className="border p-2">{index + 1}</td>
                        <td className="border p-2">
                          <button
                            onClick={() => toast.info("Session detail view will be implemented later.")}
                            className="text-blue-500 hover:underline"
                          >
                            {session.sessionId}
                          </button>
                        </td>
                        <td className="border p-2">{format(parseISO(session.date), "d MMMM yyyy")}</td>
                        <td className="border p-2">{format(parseISO(session.date), "h:mm a")}</td>
                        <td className="border p-2">{session.duration}</td>
                        <td className="border p-2">{session.studentName}</td>
                        <td className="border p-2">{session.subject}</td>
                        <td className="border p-2">{session.topic}</td>
                        <td className="border p-2">₹{session.earnings.toLocaleString()}</td>
                        <td className="border p-2">{session.status}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Earnings Overview */}
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
            <h2 className="text-2xl font-semibold text-blue-900 mb-4">Earnings Overview</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={earningsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="earnings" stroke="#2563eb" name="Earnings (₹)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <button
              onClick={() => toast.info("Withdraw functionality will be implemented with backend.")}
              className="mt-4 py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              Withdraw Earnings
            </button>
          </div>

          {/* Quick Links */}
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
            <h2 className="text-2xl font-semibold text-blue-900 mb-4">Quick Links</h2>
            <div className="flex flex-col sm:flex-row sm:space-x-4">
              <button
                onClick={() => navigate("/expert-profile")}
                className="py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 mb-2 sm:mb-0"
              >
                Profile
              </button>
              <button
                onClick={() => toast.info("Settings page will be implemented later.")}
                className="py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                Settings
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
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