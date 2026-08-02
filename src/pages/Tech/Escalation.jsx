import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import "./Escalation.css";

// FIXED: Correct image import (case-sensitive)
import logo from "../../assets/Logo.png";

import profileUser from "../../assets/profile-user.png";
import requesterAvatar from "../../assets/profile-user.png"; // Replace with real requester image if available

const Escalation = () => {
  const navigate = useNavigate();

  // Form state
  const [reason, setReason] = useState("");
  const [reasonError, setReasonError] = useState("");
  const [escalationComment, setEscalationComment] = useState("");
  const [comments, setComments] = useState([]);
  const [attachments, setAttachments] = useState([]);

  // Reminder state
  const [lastEscalationTime, setLastEscalationTime] = useState(
    localStorage.getItem("lastEscalationTime") || null
  );
  const [greeting, setGreeting] = useState("");

  const status = "Pending";
  const priority = "Medium";
  const assignedTo = "Technician A";

  // Greeting based on time
  useEffect(() => {
    const updateGreeting = () => {
      const hours = new Date().getHours();
      let greet = "Hello";

      if (hours >= 5 && hours < 12) greet = "Good Morning";
      else if (hours >= 12 && hours < 17) greet = "Good Afternoon";
      else if (hours >= 17 && hours < 21) greet = "Good Evening";
      else greet = "Good Night";

      setGreeting(greet);
    };

    updateGreeting();
    const interval = setInterval(updateGreeting, 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  // File Upload
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setAttachments([...attachments, ...files]);
  };

  const handleRemoveAttachment = (index) => {
    const updated = [...attachments];
    updated.splice(index, 1);
    setAttachments(updated);
  };

  // Add comment
  const handleAddComment = () => {
    if (escalationComment.trim() === "") return;

    const newEntry = {
      id: Date.now(),
      user: "Olivia Williams",
      text: escalationComment,
      time: new Date().toLocaleString(),
    };

    setComments([...comments, newEntry]);
    setEscalationComment("");
  };

  const formatDateTime = (dt) => new Date(dt).toLocaleString();

  // Submit Escalation
  const handleSubmit = (e) => {
    e.preventDefault();
    if (reason.trim() === "") {
      setReasonError("Please select a reason for escalation before submitting.");
      return;
    }

    setReasonError("");
    const now = new Date().toISOString();
    setLastEscalationTime(now);
    localStorage.setItem("lastEscalationTime", now);
    alert("Ticket Escalated Successfully!");
    handleAddComment();
  };

  const handleCancel = () => {
    navigate("/tech/tickets", { replace: true });
  };

  // 24-hour reminder logic
  useEffect(() => {
    if (!lastEscalationTime) return;

    const checkReminder = () => {
      const elapsedHours =
        (new Date() - new Date(lastEscalationTime)) / (1000 * 60 * 60);

      if (elapsedHours >= 24) {
        alert(
          "⏰ Reminder: This ticket has been pending follow-up for over 24 hours!"
        );
      } else {
        const msUntil24h =
          24 * 60 * 60 * 1000 - (new Date() - new Date(lastEscalationTime));
        setTimeout(checkReminder, msUntil24h);
      }
    };

    checkReminder();
  }, [lastEscalationTime]);

  return (
    <div className="escalationpage-container">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <nav>
          <ul>
            <li onClick={() => navigate("/tech/dashboard")}>🏠 Dashboard</li>
            <li onClick={() => navigate("/tech/tickets")}>🎟️ Tickets</li>
            <li onClick={() => navigate("/tech/submit-ticket")}>
              ➕ Add New Ticket
            </li>
            <li className="active" onClick={() => navigate("/tech/escalation")}>
              ⚠️ Escalate Issue
            </li>
          </ul>
        </nav>

        <div className="sidebar-admin">
          <FaUserCircle size={32} color="#fff" />
          <div className="admin-details">
            <span className="admin-name">TECH</span>
            <span className="admin-role">Technician</span>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="escalation-content">
        <header className="top-header">
          <div className="logo-area">
            <img src={logo} alt="Logo" className="header-logo" />
          </div>

          <div className="user-info">
            <p className="greeting-text">
              <strong>{greeting}, Tech</strong>
            </p>
            <img src={profileUser} alt="User" className="user-avatar-pill" />
          </div>
        </header>

        {/* SCROLLABLE AREA */}
        <div className="scrollable-section">
          {/* PAGE HEADER */}
          <div className="page-header">
            <h1>Escalate Ticket</h1>
            <p>
              <strong>
                Review details and escalate this issue for administrative
                attention.
              </strong>
            </p>
          </div>

          {/* SUMMARY BAR */}
          <div className="ticket-summary">
            <div className="summary-item">
              <span className="label">⚡ Priority</span>
              <span className={`value ${priority.toLowerCase()}`}>
                {priority}
              </span>
            </div>
            <div className="summary-item">
              <span className="label">⏳ Status</span>
              <span className="value">{status}</span>
            </div>
            <div className="summary-item">
              <span className="label">👨‍🔧 Technician</span>
              <span className="value">{assignedTo}</span>
            </div>
          </div>

          {/* PROGRESS TRACKER */}
          <div className="progress-tracker">
            <div className="step completed">Reported</div>
            <div className="step completed">Assigned</div>
            <div className="step active">In Progress</div>
            <div className="step">Escalated</div>
            <div className="step">Resolved</div>
          </div>

          {/* MAIN GRID */}
          <main className="content-area">
            {/* LEFT */}
            <div className="left-content">
              <section className="card gradient-card">
                <h2>Machine Setup Issue</h2>
                <p>
                  <strong>From:</strong> Lisa Goodman
                </p>
                <p>
                  <strong>Date:</strong> 07 January 2024, 1:38 PM
                </p>
                <p>
                  Hello, I’m having trouble setting up my new workstation. The
                  desktop PC was recently issued, but after connecting the power
                  and peripherals, it fails to boot properly. It shows a “No
                  Operating System Found” error. I’ve double-checked the power
                  cable, monitor connection, and keyboard—all seem fine.
                </p>
                <p>
                  I’ve already tried restarting multiple times, but it keeps
                  displaying the same message. When I pressed F2 for BIOS, it
                  showed that the internal hard drive is not being detected. It
                  could be a loose connection or a hardware issue with the disk.
                </p>
                <p>
                  I need this machine configured urgently since my current
                  project deadline is tomorrow. Please escalate to the technical
                  team for inspection or possible replacement.
                </p>
              </section>

              {/* ESCALATION FORM */}
              <section className="card gradient-card">
                <h2>Escalate Ticket</h2>
                <form onSubmit={handleSubmit}>
                  <label>Reason for Escalation</label>
                  <select
                    value={reason}
                    onChange={(e) => {
                      setReason(e.target.value);
                      if (e.target.value.trim() !== "") {
                        setReasonError("");
                      }
                    }}
                    required
                  >
                    <option value="">Select a reason</option>
                    <option value="urgent">
                      Urgent - Requires immediate attention
                    </option>
                    <option value="complex">
                      Complex - Needs specialist support
                    </option>
                    <option value="time">
                      Time-sensitive - Approaching deadline
                    </option>
                  </select>
                  {reasonError && (
                    <p className="field-error">{reasonError}</p>
                  )}

                  <label>Additional Comments</label>
                  <textarea
                    value={escalationComment}
                    onChange={(e) => setEscalationComment(e.target.value)}
                    placeholder="Add any additional information..."
                  ></textarea>

                  <label>Attach Supporting Files</label>
                  <input
                    type="file"
                    multiple
                    onChange={handleFileChange}
                    className="file-upload"
                    accept=".jpg,.jpeg,.png,.pdf,.docx"
                  />
                  {attachments.length > 0 && (
                    <div className="attachment-preview">
                      <ul>
                        {attachments.map((file, index) => (
                          <li key={index}>
                            📎 {file.name}{" "}
                            <button
                              type="button"
                              onClick={() => handleRemoveAttachment(index)}
                              className="remove-btn"
                            >
                              ❌
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="form-actions">
                    <button type="submit" className="btn-primary hover-glow">
                      Escalate Ticket
                    </button>
                    <button
                      type="button"
                      className="btn-secondary hover-glow"
                      onClick={() => window.location.href = "/tech/tickets"}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </section>
            </div>

            {/* RIGHT */}
            <div className="right-content">
              <section className="card gradient-card ticket-info-card">
                <h2>TICKET INFORMATION</h2>
                <div className="ticket-info-text">
                  <p>
                    <strong>🎫 Ticket ID:</strong> MSD001
                  </p>
                  <p>
                    <strong>📅 Date Created:</strong> 19/8/25, 13:38
                  </p>
                  <p>
                    <strong>📈 Status:</strong> {status}
                  </p>
                  <p>
                    <strong>⚡ Priority:</strong> {priority}
                  </p>
                  <p>
                    <strong>🧑‍🔧 Technician:</strong> {assignedTo}
                  </p>
                  <p>
                    <strong>🔁 Last Update:</strong> 21/9/2025, 10:12
                  </p>
                </div>
              </section>

              <section className="card gradient-card requester-details-card">
                <h2>REQUESTER DETAILS</h2>
                <div className="requester-header">
                  <img
                    src={requesterAvatar}
                    alt="Requester"
                    className="requester-avatar"
                  />
                  <div>
                    <p className="requester-name">Lisa Goodman</p>
                    <p className="requester-role">Marketing Department</p>
                  </div>
                </div>

                <p>
                  <strong>📧 Email:</strong> lisagoodman@gmail.com{" "}
                  <button
                    className="copy-btn"
                    onClick={() =>
                      navigator.clipboard.writeText("lisagoodman@gmail.com")
                    }
                  >
                    📋
                  </button>
                </p>

                <p>
                  <strong>📞 Phone:</strong> +254 712 345 678{" "}
                  <button
                    className="copy-btn"
                    onClick={() =>
                      navigator.clipboard.writeText("+254712345678")
                    }
                  >
                    📋
                  </button>
                </p>

                <p>
                  <strong>🏢 Floor:</strong> 3
                </p>
                <p>
                  <strong>🚪 Room:</strong> 305
                </p>
                <p>
                  <strong>🏢 Section:</strong> Permits
                </p>
                <p>
                  <strong>🏢 Directorate:</strong> CRS
                </p>
              </section>

              <section className="card gradient-card reminder-card">
                <h2>⏰ Escalation Reminder</h2>
                {lastEscalationTime ? (
                  <p>
                    Ticket escalated on:{" "}
                    <strong>{formatDateTime(lastEscalationTime)}</strong>
                    <br />
                    A reminder will trigger after 24 hours if unresolved.
                  </p>
                ) : (
                  <p>No escalation reminders scheduled.</p>
                )}
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Escalation;
