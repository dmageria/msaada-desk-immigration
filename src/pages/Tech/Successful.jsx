import React, { useEffect, useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { FaCheckCircle, FaUserCircle } from "react-icons/fa";
import successImage from "../../assets/success.png";
import logo from "../../assets/logo.png";
import profileUser from "../../assets/profile-user.png";
import "./SuccessfulPage.css";

const Successful = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ State variables
  const [countdown, setCountdown] = useState(29);
  const [userName, setUserName] = useState("User");
  const [techName, setTechName] = useState("Technician");
  const [greeting, setGreeting] = useState("");
  const [ticketId, setTicketId] = useState("");
  const [loggedDate, setLoggedDate] = useState("");
  const [loggedTime, setLoggedTime] = useState("");

  // ✅ Fetch stored names
  useEffect(() => {
    const storedUser = localStorage.getItem("username");
    const storedTech = localStorage.getItem("techname");

    if (storedUser) setUserName(storedUser);
    if (storedTech) setTechName(storedTech);
  }, []);

  // ✅ Greeting based on time of day
  useEffect(() => {
    const now = new Date();
    const hour = now.getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  // ✅ Generate ticket details
  useEffect(() => {
    const randomId = Math.floor(100000 + Math.random() * 900000);
    setTicketId(randomId);

    const now = new Date();
    const formattedDate = now.toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    const formattedTime = now.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    setLoggedDate(formattedDate);
    setLoggedTime(formattedTime);
  }, []);

  // ✅ Countdown & auto redirect
  useEffect(() => {
    const timer = setInterval(() => setCountdown((prev) => prev - 1), 1000);
    const redirectTimer = setTimeout(() => navigate("/tickets"), 29000);
    return () => {
      clearInterval(timer);
      clearTimeout(redirectTimer);
    };
  }, [navigate]);

  const handleBack = () => navigate("/tickets");

  return (
    <div className="successful-container">
      {/* === Topbar === */}
      <header className="successful-topbar">
        <div className="successful-topbar-left">
          <img src={logo} alt="Logo" className="successful-logo" />
        </div>
        <div className="successful-topbar-user">
          <span>
            {greeting}, {techName}
          </span>
          <img src={profileUser} alt="User" className="successful-user-img" />
        </div>
      </header>

      {/* === Sidebar === */}
      <aside className="successful-sidebar">
        <ul className="tech-menu">
          <li className={location.pathname === "/tech/dashboard" ? "active" : ""}>
            <Link to="/tech/dashboard">🏠 Dashboard</Link>
          </li>

          <li className={location.pathname === "/tech/tickets" ? "active" : ""}>
            <Link to="/tech/tickets">🎟️ Tickets</Link>
          </li>

          <li className={location.pathname === "/tech/submit-ticket" ? "active" : ""}>
            {location.pathname === "/tech/submit-ticket" ? (
              <span>➕ Add New Ticket</span>
            ) : (
              <Link to="/tech/submit-ticket">➕ Add New Ticket</Link>
            )}
          </li>

          <li className={location.pathname === "/tech/escalate" ? "active" : ""}>
            <Link to="/tech/escalation">⚠️ Escalate Issue</Link>
          </li>
        </ul>

        <div className="sidebar-admin">
          <FaUserCircle size={32} color="#fff" />
          <div className="admin-details">
            <span className="admin-name">{techName}</span>
            <span className="admin-role">Technician</span>
          </div>
        </div>
      </aside>

      {/* === Main Content === */}
      <main className="successful-main">
        <div className="successful-card">
          <div className="successful-image-container">
            <img
              src={successImage}
              alt="Success"
              className="successful-main-image"
            />
          </div>

          <div className="successful-content">
            <div className="successful-header">
              <FaCheckCircle className="successful-icon" />
              <span>Successful Ticket Logging</span>
            </div>

            <h2 className="successful-system-title">
              HELP DESK MANAGEMENT SYSTEM
            </h2>
            <h3 className="successful-desk-title">MSAADA DESK</h3>
            <p className="successful-contact">ICT Department, Nyayo House</p>
            <p className="successful-contact">ict@immigration.go.ke</p>

            {/* === Ticket Details === */}
            <div className="successful-details">
              <h4>Ticket Details</h4>

              <div className="successful-details-row">
                <span>Ticket ID</span>
                <span>{ticketId}</span>
              </div>

              <div className="successful-details-row">
                <span>Date Logged</span>
                <span>{loggedDate}</span>
              </div>

              <div className="successful-details-row">
                <span>Time Logged</span>
                <span>{loggedTime}</span>
              </div>

              <div className="successful-details-row">
                <span>Logged By</span>
                <span>{techName}</span>
              </div>

              <div className="successful-details-row">
                <span>On Behalf Of</span>
                <span>{userName}</span>
              </div>
            </div>

            {/* === Thank You Message === */}
            <div className="successful-thanks">
              <h2>Thanks, {techName}!</h2>
              <p>
                You have successfully logged a ticket on behalf of{" "}
                <strong>{userName}</strong>.
              </p>
            </div>

            {/* === Buttons === */}
            <div className="successful-btn-container">
              <button className="successful-back-btn" onClick={handleBack}>
                BACK
              </button>
            </div>

            <p className="successful-redirect">
              Redirecting in <strong>{countdown}</strong> seconds...
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Successful;
