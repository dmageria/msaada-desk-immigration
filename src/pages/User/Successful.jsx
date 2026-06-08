import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaCheckCircle,
  FaUserCircle,
} from "react-icons/fa";
import successImage from "../../assets/success.png";
import logo from "../../assets/logo.png";
import profileUser from "../../assets/profile-user.png";
import "./Successful.css";

const Successful = () => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(29);
  const [userName, setUserName] = useState("User");
  const [greeting, setGreeting] = useState("");
  const [ticketId, setTicketId] = useState("");
  const [loggedDate, setLoggedDate] = useState("");
  const [loggedTime, setLoggedTime] = useState("");

  // ✅ Load username
  useEffect(() => {
    const storedUser = localStorage.getItem("username");
    if (storedUser) setUserName(storedUser);
  }, []);

  // ✅ Greeting message
  useEffect(() => {
    const now = new Date();
    const hour = now.getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  // ✅ Generate Ticket ID, Date & Time
  useEffect(() => {
    const randomId = Math.floor(100000 + Math.random() * 900000);
    setTicketId(randomId);

    const now = new Date();
    const dateOptions = { weekday: "long", day: "numeric", month: "long", year: "numeric" };
    const today = now.toLocaleDateString("en-GB", dateOptions);
    const time = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

    setLoggedDate(today);
    setLoggedTime(time);
  }, []);

  // ✅ Countdown + redirect
  useEffect(() => {
    const timer = setInterval(() => setCountdown((prev) => prev - 1), 1000);
    const redirectTimer = setTimeout(() => navigate("/user/submitform"), 29000);

    return () => {
      clearInterval(timer);
      clearTimeout(redirectTimer);
    };
  }, [navigate]);

  // ✅ Handle manual back button
  const handleBack = () => {
    navigate("/user/submitform");
  };

  return (
    <div className="submitform-container">
      {/* ===== TOP BAR ===== */}
      <header className="submitform-topbar">
        <div className="submitform-topbar-left">
          <img src={logo} alt="Logo" className="submitform-topbar-logo" />
        </div>
        <div className="submitform-topbar-user">
          <span>
            {greeting}, {userName}
          </span>
          <img src={profileUser} alt="User" className="submitform-user-img" />
        </div>
      </header>

      {/* ===== SIDEBAR ===== */}
      <aside className="submitform-sidebar">
        <div className="submitform-menu">
          <ul>
            <li onClick={() => navigate("/user/dashboard")}>🏠 Dashboard</li>
            <li onClick={() => navigate("/user/tickets")}>🎟️ Tickets</li>
            <li onClick={() => navigate("/user/submitform")}>➕ Add New Ticket</li>
          </ul>
        </div>

        {/* Sidebar user info */}
        <div className="submitform-adminbox">
          <FaUserCircle size={36} color="#ccc" className="submitform-admin-avatar" />
          <div className="submitform-admin-details">
            <span className="submitform-admin-name">{userName}</span>
            <span className="submitform-admin-role">System user</span>
          </div>
        </div>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className="submitform-main">
        <div className="success-wrapper">
          <div className="success-card">
            <div className="image-section">
              <img src={successImage} alt="Success" />
            </div>
            <div className="info-section">
              <div className="success-header">
                <FaCheckCircle className="success-icon" />
                <span>Successful Ticket Logging</span>
              </div>

              <h2 className="system-title">HELP DESK MANAGEMENT SYSTEM</h2>
              <h3 className="desk-title">MSAADA DESK</h3>
              <p className="contact">ICT Department, Nyayo House</p>
              <p className="contact">ict@immigration.go.ke</p>

              <div className="ticket-details">
                <h4>Ticket Details</h4>
                <div className="details-row">
                  <span>Ticket ID</span>
                  <span>{ticketId}</span>
                </div>
                <div className="details-row">
                  <span>Date Logged</span>
                  <span>{loggedDate}</span>
                </div>
                <div className="details-row">
                  <span>Time Logged</span>
                  <span>{loggedTime}</span>
                </div>
              </div>

              <div className="thanks">
                <h2>Thanks, {userName}!</h2>
                <p>Your ticket has been logged successfully.</p>
                <p>We’ll get back to you shortly.</p>
              </div>

              <div className="btn-container">
                <button className="back-btn" onClick={handleBack}>
                  BACK
                </button>
              </div>

              <p className="redirect">
                You will be redirected in <strong>{countdown}</strong> seconds.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Successful;
