import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

import "./Escalation.css";

// 🖼️ Assets
import logo from "../../assets/logo.png";
import profileUser from "../../assets/profile-user.png";

const Escalation = () => {
  const navigate = useNavigate();

  /* ==============================
     🔧 STATE MANAGEMENT
  ============================== */
  const [assignee, setAssignee] = useState("Admin (Me)");
  const [priority, setPriority] = useState("Medium");
  const [remarks, setRemarks] = useState("");
  const [status] = useState("Pending");
  const [comments, setComments] = useState([
    { id: 1, user: "Technician A", text: "Investigating root cause...", time: "2h ago" },
    { id: 2, user: "Admin", text: "Please update logs once checked.", time: "1h ago" },
  ]);
  const [newComment, setNewComment] = useState("");
  const [ticketSummary] = useState({
    ticketId: "12345",
    escalatedBy: "Technician A",
    reason: "Complex – Needs specialist support",
    dateEscalated: "21 Oct 2025",
  });

  /* ==============================
     ⚙️ HANDLER FUNCTIONS
  ============================== */
  const handleAssign = (e) => {
    e.preventDefault();
    if (!remarks.trim()) {
      alert("Please provide admin remarks before assigning.");
      return;
    }
    alert(`✅ Ticket assigned to ${assignee} with ${priority} priority.`);
    navigate("/admin/tickets");
  };

  const handleCancel = (e) => {
    e.preventDefault();
    setRemarks("");
    alert("Ticket reassignment canceled.");
    navigate("/admin/tickets");
  };

  const handleAddComment = () => {
    if (newComment.trim() !== "") {
      const comment = {
        id: comments.length + 1,
        user: "Admin (You)",
        text: newComment,
        time: "Just now",
      };
      setComments([...comments, comment]);
      setNewComment("");
      alert("✅ Comment posted successfully!");
    } else {
      alert("⚠️ Please type a comment before posting.");
    }
  };

  /* ==============================
     🧭 PAGE STRUCTURE
  ============================== */
  return (
    <div className="escalationpage-container">
      {/* 🔝 HEADER BAR */}
      <header className="escalationpage-topbar">
        <div className="escalationpage-topbar-left">
          <img src={logo} alt="Logo" className="escalationpage-topbar-logo" />
        </div>
        <div className="escalationpage-topbar-user">
          <span>Good Afternoon, Admin</span>
          <img src={profileUser} alt="User" className="escalationpage-user-img" />
        </div>
      </header>
{/* 🧭 SIDEBAR */}
<aside className="escalationpage-sidebar">
  <nav>
    <ul>
      <li onClick={() => navigate("/admin/dashboard")}>🏠 Dashboard</li>
      <li onClick={() => navigate("/admin/new-ticket")}>➕ Add New Ticket</li>
      <li onClick={() => navigate("/admin/tickets")}>🎟️ My Tickets</li>
      <li className="active">⚠️ Escalate Issue</li>
      <li onClick={() => navigate("/admin/register-user")}>🧾 User Registration</li>
      <li onClick={() => navigate("/admin/users")}>👥 User Management</li>
      <li onClick={() => navigate("/admin/reports")}>📊 Reports</li>
      
    </ul>
  </nav>
{/* === Admin Info at bottom === */}
  <div className="sidebar-admin">
    <FaUserCircle size={32} color="#333" />
    <div className="admin-details">
      <span className="admin-name">Admin</span>
      <span className="admin-role">System Administrator</span>
    </div>
  </div>

</aside>


      {/* 🧩 MAIN CONTENT */}
      <main className="escalationpage-main full-width-content">
        <div className="escalationpage-content">
          {/* 🔷 PAGE HEADER */}
          <div className="page-header">
            <h1>ESCALATE</h1>
            <p>
              <strong>
                MANAGE AND REVIEW ESCALATED TICKETS REQUIRING ADMINISTRATIVE ATTENTION.
              </strong>
            </p>
          </div>

          {/* === TICKET DETAILS GRID === */}
          <div className="escalation-grid two-column">
            {/* 🧾 MACHINE SETUP ISSUE */}
            <div className="card machine-issue-card">
              <h2>MACHINE SETUP ISSUE</h2>
              <p><strong>FROM:</strong> Lisa Goodman</p>
              <p><strong>DATE:</strong> 07 January 2024, 1:38 PM</p>
              <p className="ticket-description">
                Hello, I’m having trouble setting up my new workstation. The computer won’t connect
                to the network printer on floor 3. I’ve tried restarting both the computer and the
                printer, but the issue persists. The printer appears in the network list but shows
                as “offline” when I try to print. I’ve also confirmed that other devices on the same
                floor can print without any problems. It might be a configuration or driver issue on
                my workstation. Can someone please assist with troubleshooting this?
              </p>
            </div>

            {/* 🧩 TICKET INFORMATION */}
            <div className="card ticket-info-card">
              <h2>TICKET INFORMATION</h2>
              <div className="ticket-info-text">
                <p><strong>🎫 Ticket ID:</strong> MSD001</p>
                <p><strong>📅 Date Created:</strong> 19/8/25, 13:38</p>
                <p><strong>📈 Status:</strong> {status}</p>
                <p><strong>⚡ Priority:</strong> {priority}</p>
                <p><strong>🧑‍🔧 Assigned Technician:</strong> Technician A</p>
                <p><strong>🔁 Last Update:</strong> 21/9/2025, 10:12</p>
              </div>
            </div>
          </div>

          {/* === ESCALATION DETAILS GRID === */}
          <div className="escalation-grid two-column">
            {/* 🚀 ESCALATE TICKET DETAILS */}
            <div className="card escalate-details-card">
              <h2>ESCALATE TICKET</h2>
              <div className="editable-field">
                <label>Reason for Escalation</label>
                <textarea defaultValue="Complex – Needs specialist support" rows="2" />
              </div>
              <div className="editable-field">
                <label>Additional Comments</label>
                <textarea
                  defaultValue="The issue requires database-level troubleshooting, which is beyond current access permissions. Requesting escalation to database admin for advanced diagnosis."
                  rows="4"
                />
              </div>
            </div>

            {/* 🧍 REQUESTER DETAILS */}
            <div className="card requester-details-card">
              <h2>REQUESTER DETAILS</h2>
              <p><strong>👤 Name:</strong> Lisa Goodman</p>
              <p>
                <strong>📧 Email:</strong> lisagoodman@gmail.com{" "}
                <button
                  className="copy-btn"
                  onClick={() => navigator.clipboard.writeText("lisagoodman@gmail.com")}
                >
                  📋
                </button>
              </p>
              <p>
                <strong>📞 Phone:</strong> +254 712 345 678{" "}
                <button
                  className="copy-btn"
                  onClick={() => navigator.clipboard.writeText("+254712345678")}
                >
                  📋
                </button>
              </p>
              <p><strong>🏢 Department:</strong> Marketing</p>
              <p><strong>🏬 Floor:</strong> 3</p>
              <p><strong>🚪 Room:</strong> 305</p>
               <p><strong>🏢 section </strong> permits</p>
                <p><strong>🏢 Directorate:</strong> CRS</p>
              
            </div>
          </div>

          {/* === COMMENTS + ACTIVITY LOG GRID === */}
          <div className="escalation-grid comments-activity-grid">
            {/* 💬 COMMENTS SECTION */}
            <div className="card comments-section">
              <h2>COMMENTS</h2>
              <div className="comments-list">
                {comments.map((comment) => (
                  <div key={comment.id} className="comment-item">
                    <strong>{comment.user}</strong>
                    <p>{comment.text}</p>
                    <span>{comment.time}</span>
                  </div>
                ))}
              </div>
              <div className="add-comment">
                <textarea
                  placeholder="Add a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                />
                <button onClick={handleAddComment}>POST</button>
              </div>
            </div>

            {/* 🔔 ACTIVITY LOG */}
            <div className="card activity-log">
              <h2>ACTIVITY LOG</h2>
              <ul>
                <li>✅ Ticket escalated to Admin by Technician A</li>
                <li>📅 Priority changed to Medium</li>
                <li>💬 Admin added a remark: “Pending database review.”</li>
                <li>💬 Technician took it up to check out and update.”</li>
                <li>✅ Ticket update to resolved</li>
              </ul>
            </div>
          </div>

          {/* 🔁 REASSIGN SECTION */}
          <form className="reassign-section" onSubmit={handleAssign}>
            <h2>REASSIGN TICKET</h2>
            <div className="reassign-form">
              {/* LEFT COLUMN */}
              <div className="reassign-left">
                <h3>TICKET SUMMARY</h3>
                <label>Ticket ID</label>
                <input type="text" value={ticketSummary.ticketId} readOnly />
                <label>Escalated By</label>
                <input type="text" value={ticketSummary.escalatedBy} readOnly />
                <label>Reason</label>
                <textarea rows="2" value={ticketSummary.reason} readOnly />
                <label>Date Escalated</label>
                <input type="text" value={ticketSummary.dateEscalated} readOnly />
              </div>

              {/* RIGHT COLUMN */}
              <div className="reassign-right">
                <h3>ASSIGNMENT DETAILS</h3>
                <label>Assigning To</label>
                <select value={assignee} onChange={(e) => setAssignee(e.target.value)}>
                  <option value="Admin (Me)">Admin (Me)</option>
                  <option value="Technician B">Technician B</option>
                  <option value="Technician C">Technician C</option>
                </select>

                <label>Priority</label>
                <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>

                <label>Admin Remarks</label>
                <textarea
                  rows="3"
                  placeholder="Please add remarks before assigning."
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                />
              </div>
            </div>

            <div className="reassign-actions sticky-bar">
              <button type="submit" className="btn-primary">ASSIGN TICKET</button>
              <button type="button" className="btn-secondary" onClick={handleCancel}>
                CANCEL
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Escalation;
