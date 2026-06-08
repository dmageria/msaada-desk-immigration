import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import "./TicketHistory.css";

import logo from "../../assets/logo.png";
import profileUser from "../../assets/profile-user.png";

const TicketHistory = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const normalize = (str) => str.toLowerCase().replace(/\s+/g, "-");

  const tickets = [
    { id: 45, issue: "Login not working", priority: "High", status: "Open", date: "2025-07-30", time: "09:45 AM" },
    { id: 46, issue: "Email not syncing", priority: "Medium", status: "In Progress", date: "2025-07-29", time: "11:30 AM" },
    { id: 47, issue: "IFMIS connection issue", priority: "Low", status: "Resolved", date: "2025-07-29", time: "02:15 PM" },
    { id: 50, issue: "CPU overheating", priority: "High", status: "Open", date: "2025-07-30", time: "10:05 AM" },
    { id: 52, issue: "Printer not responding", priority: "Medium", status: "Resolved", date: "2025-07-28", time: "01:20 PM" },
    { id: 53, issue: "Forgot password", priority: "Low", status: "Resolved", date: "2025-07-28", time: "04:00 PM" },
    { id: 54, issue: "POS terminal not printing", priority: "Medium", status: "In Progress", date: "2025-07-28", time: "03:45 PM" },
    { id: 55, issue: "Slow internet connection", priority: "Low", status: "Open", date: "2025-07-30", time: "08:30 AM" },
    { id: 57, issue: "Windows update failure", priority: "Medium", status: "Pending", date: "2025-07-27", time: "05:10 PM" },
    { id: 62, issue: "Terminal freezing during use", priority: "Medium", status: "In Progress", date: "2025-07-28", time: "12:10 PM" },
    { id: 59, issue: "Network outage", priority: "High", status: "Resolved", date: "2025-07-28", time: "09:55 AM" },
    { id: 99, issue: "Cannot open Excel file", priority: "Low", status: "Resolved", date: "2025-07-29", time: "11:45 AM" },
    { id: 108, issue: "Printer not responding", priority: "Medium", status: "Resolved", date: "2025-02-18", time: "10:20 AM" },
    { id: 1047, issue: "Slow internet connection", priority: "Low", status: "Open", date: "2025-07-30", time: "07:55 AM" },
    { id: 684, issue: "Windows update", priority: "High", status: "Pending", date: "2025-07-27", time: "03:10 PM" },
    { id: 287, issue: "Terminal freezing during use", priority: "Low", status: "In Progress", date: "2025-07-28", time: "02:40 PM" },
    { id: 279, issue: "Cannot open Excel file", priority: "Medium", status: "Resolved", date: "2025-07-29", time: "04:35 PM" },
  ];

  const filteredTickets = tickets.filter((ticket) => {
    const searchLower = search.toLowerCase().trim();
    const paddedId = String(ticket.id).padStart(3, "0");

    const ticketIdFormatted = `MSD${paddedId}`.toLowerCase(); // MSD045
    const ticketIdPlain = `MSD${ticket.id}`.toLowerCase(); // MSD45
    const ticketIdNumber = paddedId; // 045
    const ticketIdRaw = `${ticket.id}`; // 45

    const matchesSearch =
      ticket.issue.toLowerCase().includes(searchLower) ||
      ticketIdFormatted.includes(searchLower) ||
      ticketIdPlain.includes(searchLower) ||
      ticketIdNumber.includes(searchLower) ||
      ticketIdRaw.includes(searchLower);

    const matchesStatus =
      statusFilter === "all" || normalize(ticket.status) === normalize(statusFilter);

    const matchesPriority =
      priorityFilter === "all" || normalize(ticket.priority) === normalize(priorityFilter);

    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="submitform-container">
      <header className="submitform-topbar">
        <div className="submitform-topbar-left">
          <img src={logo} alt="Logo" className="submitform-topbar-logo" />
        </div>
        <div className="submitform-topbar-user">
          <span>Good Afternoon, User</span>
          <img src={profileUser} alt="User" className="submitform-user-img" />
        </div>
      </header>

      <aside className="submitform-sidebar">
        <div className="submitform-menu">
          <ul>
            <li onClick={() => navigate("/user/dashboard")}>🏠 Dashboard</li>
            <li onClick={() => navigate("/user/submitform")}>➕ Add New Ticket</li>
            <li className="active">🎟️ My Tickets</li>
          </ul>
        </div>

        <div className="submitform-adminbox">
          <FaUserCircle size={36} color="#ccc" className="submitform-admin-avatar" />
          <div className="submitform-admin-details">
            <span className="submitform-admin-name">User</span>
            <span className="submitform-admin-role">System user</span>
          </div>
        </div>
      </aside>

      <main className="submitform-main">
        <div className="ticket-history-wrapper">
          <h2>Ticket History</h2>

          <div className="filter-bar reduced-gap">
            <input
              type="text"
              placeholder="Search tickets by ID or issue..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Status</option>
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="pending">Pending</option>
            </select>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <table className="ticket-table">
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Issue</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Date</th>
                <th>Time Logged</th>
              </tr>
            </thead>
            <tbody>
              {filteredTickets.length > 0 ? (
                filteredTickets.map((ticket) => {
                  const padded = String(ticket.id).padStart(3, "0");
                  return (
                    <tr key={ticket.id}>
                      <td>{`MSD${padded}`}</td>
                      <td>{ticket.issue}</td>
                      <td>
                        <span className={`priority-badge priority-${normalize(ticket.priority)}`}>
                          {ticket.priority}
                        </span>
                      </td>
                      <td>
                        <span className={`status-badge status-${normalize(ticket.status)}`}>
                          {ticket.status}
                        </span>
                      </td>
                      <td>{ticket.date}</td>
                      <td>{ticket.time}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center", padding: "20px" }}>
                    No tickets found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default TicketHistory;
