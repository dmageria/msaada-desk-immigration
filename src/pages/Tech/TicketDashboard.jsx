import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./TicketDashboard.css";
import logo from "../../assets/logo.png";

const TicketDashboard = () => {
  const navigate = useNavigate();

  // === THEME ===
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  // === LOGOUT FUNCTION (COPIED FROM FIRST CODE) ===
  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate("/login");
  };

  // === STATES ===
  const [sortOrder, setSortOrder] = useState("asc");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTicket, setActiveTicket] = useState(null);

  // Live clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const [tickets, setTickets] = useState([
    { id: "TK-1001", status: "Pending", created: "12 March 2024", updated: "10/27/2025", dept: "ICT Support", floor: 2, room: 210 },
    { id: "TK-6711", status: "Resolved", created: "15 April 2024", updated: "10/26/2025", dept: "Marketing", floor: 3, room: 305 },
    { id: "TKT-1903", status: "Pending", created: "21 June 2024", updated: "10/27/2025", dept: "Finance", floor: 1, room: 108 },
    { id: "TKT-2005", status: "In Progress", created: "10 August 2024", updated: "10/27/2025", dept: "Procurement", floor: 2, room: 220 },
    { id: "TKT-2110", status: "Pending", created: "25 August 2024", updated: "10/28/2025", dept: "Human Resources", floor: 4, room: 405 },
    { id: "TKT-2212", status: "Resolved", created: "12 September 2024", updated: "10/27/2025", dept: "Customer Service", floor: 1, room: 110 },
    { id: "TKT-2308", status: "Pending", created: "30 September 2024", updated: "10/29/2025", dept: "ICT Support", floor: 2, room: 215 },
    { id: "TKT-2405", status: "In Progress", created: "10 October 2024", updated: "10/27/2025", dept: "Operations", floor: 5, room: 510 },
    { id: "TKT-2450", status: "Pending", created: "15 October 2024", updated: "10/30/2025", dept: "Security", floor: 1, room: 105 },
    { id: "TKT-2601", status: "Resolved", created: "22 October 2024", updated: "10/29/2025", dept: "Maintenance", floor: 3, room: 315 },
    { id: "TKT-2750", status: "Pending", created: "28 October 2024", updated: "10/30/2025", dept: "Research & Development", floor: 6, room: 601 },
    { id: "TKT-2802", status: "In Progress", created: "29 October 2024", updated: "10/30/2025", dept: "ICT Support", floor: 2, room: 205 },
    { id: "TKT-2905", status: "Pending", created: "30 October 2024", updated: "10/30/2025", dept: "Legal", floor: 4, room: 420 },
    { id: "TKT-3003", status: "Resolved", created: "01 November 2024", updated: "10/30/2025", dept: "Public Relations", floor: 3, room: 310 },
  ]);

  const sortedTickets = [...tickets].sort((a, b) => {
    const dateA = new Date(a.created);
    const dateB = new Date(b.created);
    return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
  });

  const filteredTickets =
    statusFilter === "All"
      ? sortedTickets
      : sortedTickets.filter((t) => t.status === statusFilter);

  const handleClickTicket = (ticket) => {
    if (activeTicket && activeTicket.status !== "Resolved") {
      alert(`You must resolve ticket ${activeTicket.id} first (FIFO enforced).`);
      return;
    }
    setActiveTicket(ticket);

    const existing = JSON.parse(localStorage.getItem("tickets")) || [];
    const alreadyExists = existing.some((t) => t.id === ticket.id);

    if (!alreadyExists) {
      const updated = [...existing, ticket];
      localStorage.setItem("tickets", JSON.stringify(updated));
    }

    navigate("/tech/tickets");
  };

  const markAsResolved = (id) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: "Resolved" } : t))
    );
    setActiveTicket(null);
  };

  const totalCount = tickets.length;
  const resolvedCount = tickets.filter((t) => t.status === "Resolved").length;
  const pendingCount = tickets.filter((t) => t.status === "Pending").length;
  const inProgressCount = tickets.filter((t) => t.status === "In Progress").length;

  return (
    <div className={`ticket-dashboard ${theme}`}>
      {/* === HEADER === */}
      <div className="ticket-header">
        <img src={logo} alt="Logo" className="ticket-logo" />

        <div className="ticket-team-info">
          <span className="team-name">Msaada Desk Team</span>
          <span className="time">{currentTime.toLocaleTimeString()}</span>
        </div>

        <div className="header-controls">
          <select
            className="sort-dropdown"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="asc">📅 Oldest First (FIFO)</option>
            <option value="desc">🆕 Newest First (LIFO)</option>
          </select>

          <button
            className="mytickets-btn"
            onClick={() => navigate("/tech/tickets")}
          >
            🎟️ My Tickets
          </button>

          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
          </button>

          {/* ✅ LOGOUT BUTTON INSERTED HERE */}
          <button className="logout-btn" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </div>

      {/* === KPI SUMMARY === */}
      <div className="kpi-summary">
        <div className={`kpi-card total ${statusFilter === "All" ? "active" : ""}`} onClick={() => setStatusFilter("All")}>
          <h4>Total</h4>
          <p>{totalCount}</p>
        </div>
        <div className={`kpi-card resolved ${statusFilter === "Resolved" ? "active" : ""}`} onClick={() => setStatusFilter("Resolved")}>
          <h4>✅ Resolved</h4>
          <p>{resolvedCount}</p>
        </div>
        <div className={`kpi-card in-progress ${statusFilter === "In Progress" ? "active" : ""}`} onClick={() => setStatusFilter("In Progress")}>
          <h4>🕒 In Progress</h4>
          <p>{inProgressCount}</p>
        </div>
        <div className={`kpi-card pending ${statusFilter === "Pending" ? "active" : ""}`} onClick={() => setStatusFilter("Pending")}>
          <h4>🚨 Pending</h4>
          <p>{pendingCount}</p>
        </div>
      </div>

      {/* === LIST === */}
      <div className="ticket-grid">
        {filteredTickets.map((ticket) => {
          const isDisabled =
            activeTicket && activeTicket.id !== ticket.id && activeTicket.status !== "Resolved";

          return (
            <div
              key={ticket.id}
              className={`ticket-card ${activeTicket?.id === ticket.id ? "active" : ""} ${isDisabled ? "disabled" : ""}`}
              onClick={() => !isDisabled && handleClickTicket(ticket)}
            >
              <h4>🎫 Ticket Information</h4>

              <p><strong>ID:</strong> {ticket.id}</p>

              <p>
                <strong>Status:</strong>
                <span
                  className={`status-text ${ticket.status.toLowerCase().replace(" ", "")}`}
                  style={{ marginLeft: "6px" }}
                >
                  {ticket.status}
                </span>
              </p>

              <p><strong>Created:</strong> {ticket.created}</p>
              <p><strong>Updated:</strong> {ticket.updated}</p>
              <p><strong>Department:</strong> {ticket.dept}</p>
              <p><strong>Floor:</strong> {ticket.floor}</p>
              <p><strong>Room:</strong> {ticket.room}</p>

              {activeTicket?.id === ticket.id && ticket.status !== "Resolved" && (
                <button className="resolve-btn" onClick={() => markAsResolved(ticket.id)}>
                  ✅ Mark as Resolved
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TicketDashboard;
