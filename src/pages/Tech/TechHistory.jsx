import React, { useState } from "react";
import "./TechHistory.css";
import { FaUserCircle } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import profileUser from "../../assets/profile-user.png";
import logo from "../../assets/logo.png";


const TechHistory = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editRow, setEditRow] = useState(null);
  const [editStatus, setEditStatus] = useState("");
  const [toast, setToast] = useState(null);

  const navigate = useNavigate();

  // ✅ Tickets with Priority
  const [tickets, setTickets] = useState([
    {
      id: "Msd1001",
      requester: "John Smith",
      issue: "Login issues",
      department: "IT Support",
      status: "Open",
      priority: "High",
      description: "Unable to login to the portal",
      comments: "Assigned to IT team",
      file: "/files/Login_Issue_Report.pdf",
    },
    {
      id: "Msd0988",
      requester: "Robert Wilson",
      issue: "Network access",
      department: "IT Support",
      status: "In Progress",
      priority: "Medium",
      description: "VPN access needed",
      comments: "Config in progress",
      file: "/files/VPN_Request_Form.docx",
    },
    {
      id: "Msd0975",
      requester: "Lisa Miller",
      issue: "Password reset",
      department: "IT Support",
      status: "Resolved",
      priority: "Low",
      description: "Forgot HR password",
      comments: "Reset done",
      file: "/files/Password_Reset_Log.pdf",
    },
    {
      id: "Msd6711",
      requester: "Robert Owen",
      issue: "Word Activation",
      department: "IT Support",
      status: "Open",
      priority: "High",
      description: "Can't type in Word",
      comments: "Please assist",
      file: "/files/Word_Activation_Support.txt",
    },
  ]);

  // ✅ Summary
  const summary = tickets.reduce(
    (acc, t) => {
      if (t.status === "Open") acc.active++;
      if (t.status === "In Progress") acc.inProgress++;
      if (t.status === "Resolved") acc.resolved++;
      return acc;
    },
    { active: 0, inProgress: 0, resolved: 0 }
  );

  // ✅ Filter tickets
  const filteredTickets = tickets.filter(
    (t) =>
      (filter === "All" || t.status === filter) &&
      (t.issue.toLowerCase().includes(search.toLowerCase()) ||
        t.requester.toLowerCase().includes(search.toLowerCase()) ||
        t.id.toLowerCase().includes(search.toLowerCase()))
  );

  const openTickets = filteredTickets.filter((t) => t.status === "Open");
  const inProgressTickets = filteredTickets.filter(
    (t) => t.status === "In Progress"
  );
  const resolvedTickets = filteredTickets.filter(
    (t) => t.status === "Resolved"
  );

  // ✅ Edit handlers
  const handleEditClick = (ticket) => {
    setEditRow(ticket.id);
    setEditStatus(ticket.status);
  };

  const handleSave = (id) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: editStatus } : t))
    );
    setToast("✅ Ticket status updated!");
    setTimeout(() => setToast(null), 3000);
    setEditRow(null);
  };

  const handleCancel = () => setEditRow(null);

  // ✅ Row UI
  const renderRow = (t) => (
    <tr key={t.id}>
      <td>{t.id}</td>
      <td>{t.requester}</td>
      <td>{t.issue}</td>
      <td>{t.department}</td>

      <td>
        {editRow === t.id ? (
          <select
            value={editStatus}
            onChange={(e) => setEditStatus(e.target.value)}
            className="status-select"
          >
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        ) : (
          <span
            className={`snap-status ${t.status
              .toLowerCase()
              .replace(/\s+/g, "-")}`}
          >
            {t.status}
          </span>
        )}
      </td>

      <td>
        <span className={`priority-badge ${t.priority.toLowerCase()}`}>
          {t.priority}
        </span>
      </td>

      <td>{t.description}</td>
      <td>{t.comments}</td>

      <td>
        {t.file ? (
          <a href={t.file} download className="edit-btn download-btn">
            📥 Download
          </a>
        ) : (
          <span className="no-file">No file</span>
        )}
      </td>

      <td className="action-buttons">
        {editRow === t.id ? (
          <>
            <button className="save-btn" onClick={() => handleSave(t.id)}>
              💾 Save
            </button>
            <button className="cancel-btn" onClick={handleCancel}>
              ✖ Cancel
            </button>
          </>
        ) : (
          <button className="edit-btn" onClick={() => handleEditClick(t)}>
            📝 Edit
          </button>
        )}
      </td>
    </tr>
  );

  // ✅ Dynamic greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="tech-dashboard">
      {/* Header */}
      <header className="tech-topbar">
        <img src={logo} alt="Logo" className="topbar-logo" />

        <div className="header-main">
          <div className="user-info">
            <p>
              <strong>{getGreeting()}, Tech</strong>
            </p>
            <img src={profileUser} alt="User" className="user-avatar" />
          </div>
        </div>
      </header>

      <div className="tech-body">
        {/* Sidebar */}
        <aside className="tech-sidebar">
          <ul className="tech-menu">
            <li>
              <Link to="/tech/dashboard">🏠 Dashboard</Link>
            </li>
            <li className="active">
              <Link to="/tech/tickets">🎟️ Tickets</Link>
            </li>
            <li>
              <Link to="/tech/submit-ticket">➕ Add New Ticket</Link>
            </li>
            <li>
              <Link to="/tech/escalation">⚠️ Escalate Issue</Link>
            </li>
          </ul>

          <div className="sidebar-admin">
            <FaUserCircle size={32} color="#fff" />
            <div className="admin-details">
              <span className="admin-name">TECH</span>
              <span className="admin-role">Technician</span>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="tech-main">
          {/* ✅ Summary Cards */}
          <div className="summary-section">
            <div
              className={`summary-card black ${
                filter === "Open" ? "active" : ""
              }`}
              onClick={() => setFilter("Open")}
            >
              <div className="card-icon">📂</div>
              <div className="card-info">
                <h2>{summary.active}</h2>
                <p>Active Tickets</p>
              </div>
            </div>

            <div
              className={`summary-card red ${
                filter === "In Progress" ? "active" : ""
              }`}
              onClick={() => setFilter("In Progress")}
            >
              <div className="card-icon">⏳</div>
              <div className="card-info">
                <h2>{summary.inProgress}</h2>
                <p>In Progress</p>
              </div>
            </div>

            <div
              className={`summary-card purple ${
                filter === "Resolved" ? "active" : ""
              }`}
              onClick={() => setFilter("Resolved")}
            >
              <div className="card-icon">✅</div>
              <div className="card-info">
                <h2>{summary.resolved}</h2>
                <p>Resolved</p>
              </div>
            </div>
          </div>

          {/* ✅ My Tickets Header + Search */}
          <div className="my-tickets-header">
            <div className="header-left">
              <span className="header-icon">🎟️</span>
              <h2>My Tickets</h2>
            </div>
            <div className="header-middle">
              <input
                type="text"
                placeholder="Search by ID, issue, or requester..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="All">All</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
              <button
                onClick={() => {
                  setSearch("");
                  setFilter("All");
                }}
              >
                Reset
              </button>
            </div>
            <div className="header-right">
              <button
                className="create-ticket-btn"
                onClick={() => navigate("/tech/submit-ticket")}
              >
                + Create Ticket
              </button>
            </div>
          </div>

          {/* ✅ Tables */}
          <section>
            <h3>Open Tickets</h3>
            <table className="snap-table">
              <thead>
                <tr>
                  <th>Ticket ID</th>
                  <th>Requester</th>
                  <th>Issue</th>
                  <th>Dept</th>
                  <th>Status</th>
                  <th>Priority</th>
                  <th>Description</th>
                  <th>Comments</th>
                  <th>File</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>{openTickets.map(renderRow)}</tbody>
            </table>
          </section>

          <section>
            <h3>In Progress Tickets</h3>
            <table className="snap-table">
              <thead>
                <tr>
                  <th>Ticket ID</th>
                  <th>Requester</th>
                  <th>Issue</th>
                  <th>Dept</th>
                  <th>Status</th>
                  <th>Priority</th>
                  <th>Description</th>
                  <th>Comments</th>
                  <th>File</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>{inProgressTickets.map(renderRow)}</tbody>
            </table>
          </section>

          <section>
            <h3>Resolved Tickets</h3>
            <table className="snap-table">
              <thead>
                <tr>
                  <th>Ticket ID</th>
                  <th>Requester</th>
                  <th>Issue</th>
                  <th>Dept</th>
                  <th>Status</th>
                  <th>Priority</th>
                  <th>Description</th>
                  <th>Comments</th>
                  <th>File</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>{resolvedTickets.map(renderRow)}</tbody>
            </table>
          </section>
        </main>
      </div>

      {toast && <div className="toast-notification">{toast}</div>}
    </div>
  );
};

export default TechHistory;
