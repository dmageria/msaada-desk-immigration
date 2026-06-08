import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle, FaUserCircle } from "react-icons/fa";
import successImage from "../../assets/success.png";
import logo from "../../assets/Logo.png";
import profileUser from "../../assets/profile-user.png";
import "./SuccessfulPage.css"; // ✅ isolated CSS file

const Successful = () => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(29);
  const [userName, setUserName] = useState("Admin");
  const [greeting, setGreeting] = useState("");
  const [ticketId, setTicketId] = useState("");
  const [loggedDate, setLoggedDate] = useState("");
  const [loggedTime, setLoggedTime] = useState("");

  // ✅ Retrieve logged-in username
  useEffect(() => {
    const storedUser = localStorage.getItem("username");
    if (storedUser) setUserName(storedUser);
  }, []);

  // ✅ Determine greeting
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

  // ✅ Countdown & Redirect to My Tickets
  useEffect(() => {
    const timer = setInterval(() => setCountdown((prev) => prev - 1), 1000);
    const redirectTimer = setTimeout(() => navigate("/tickets"), 29000);
    return () => {
      clearInterval(timer);
      clearTimeout(redirectTimer);
    };
  }, [navigate]);

  // ✅ Manual Back Button
  const handleBack = () => {
    navigate("/admin/tickets");
  };

  return (
    <div className="successful-container">
      {/* ===== TOP BAR ===== */}
      <header className="successful-topbar">
        <div className="successful-topbar-left">
          <img src={logo} alt="Logo" className="successful-logo" />
        </div>
        <div className="successful-topbar-user">
          <span>
            {greeting}, {userName}
          </span>
          <img src={profileUser} alt="User" className="successful-user-img" />
        </div>
      </header>

      {/* ===== SIDEBAR ===== */}
      <aside className="successful-sidebar">
        <div className="successful-sidebar-menu">
          <ul>
            <li onClick={() => navigate("/admin/tickets")}>🏠 Dashboard</li>
            <li onClick={() => navigate("/admin/new-ticket")}>➕ Add New Ticket</li>
            <li onClick={() => navigate("/admin/tickets")}>🎟️ My Tickets</li>
            <li onClick={() => navigate("/admin/escalation")}>⚠️ Escalate Issue</li>
            <li onClick={() => navigate("/admin/users")}>👥 User Management</li>
            <li onClick={() => navigate("/admin/register-user")}>🧾 User Registration</li>
            <li onClick={() => navigate("/admin/reports")}>📊 Reports</li>
          </ul>
        </div>

        <div className="successful-sidebar-bottom">
          <div className="successful-admin-icon">
            <FaUserCircle />
          </div>
          <div className="successful-admin-name">Admin</div>
        </div>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className="successful-main">
        <div className="successful-card">
          <div className="successful-image-container">
            <img src={successImage} alt="Success" className="successful-main-image" />
          </div>

          <div className="successful-content">
            <div className="successful-header">
              <FaCheckCircle className="successful-icon" />
              <span>Ticket Successfully Logged</span>
            </div>

            <h2 className="successful-system-title">HELP DESK MANAGEMENT SYSTEM</h2>
            <h3 className="successful-desk-title">MSAADA DESK</h3>
            <p className="successful-contact">ICT Department, Nyayo House</p>
            <p className="successful-contact">ict@immigration.go.ke</p>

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
            </div>

            <div className="successful-thanks">
              <h2>Thank you, {userName}!</h2>
              <p>
                The ticket has been successfully logged <strong>on behalf of the user</strong>.
              </p>
            </div>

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
