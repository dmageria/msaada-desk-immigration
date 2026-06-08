import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import { FaUserCircle } from "react-icons/fa";
import profileUser from "../../assets/profile-user.png";
import "./MyTickets.css";

const formatDate = (isoDate) => {
  if (!isoDate) return "";
  return new Date(isoDate).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const priorityColors = {
  High: "#e53935",
  Medium: "#ff9800",
  Low: "#43a047",
  Critical: "#b71c1c",
};

const statusColors = {
  Open: "#1976d2",
  Progress: "#fbc02d",
  Resolved: "#388e3c",
  Closed: "#616161",
  Escalated: "#d32f2f",
};

export default function MyTicket() {
  const [tickets, setTickets] = useState([
    { id: "TKT-1903", date: "2023-05-16", user: "John Doe", priority: "High", summary: "Server crashed during peak hours", assigned: "IT Support", status: "Open", lastUpdated: "2023-05-16" },
    { id: "TKT-1902", date: "2023-05-14", user: "Jane Smith", priority: "High", summary: "Email notifications not working", assigned: "Help Desk", status: "Progress", lastUpdated: "2023-05-14" },
    { id: "TKT-1901", date: "2023-05-12", user: "Robert Johnson", priority: "Low", summary: "Password reset request", assigned: "Help Team", status: "Resolved", lastUpdated: "2023-05-12" },
    { id: "TKT-1900", date: "2023-05-10", user: "Emily Davis", priority: "Medium", summary: "Database connection timeout", assigned: "DBA Team", status: "Open", lastUpdated: "2023-05-10" },
    { id: "TKT-1899", date: "2023-05-08", user: "Chris Evans", priority: "Medium", summary: "Mobile app login issue", assigned: "Mobile Team", status: "Progress", lastUpdated: "2023-05-08" },
  ]);

  const [escalated, setEscalated] = useState([
    { id: "INC-142", date: "2023-04-12", user: "John", priority: "High", summary: "Server performance degradation", assigned: "Network Team", status: "Open", lastUpdated: "2023-04-12" },
    { id: "INC-140", date: "2023-04-11", user: "Sylvia", priority: "Critical", summary: "Security vulnerability detected", assigned: "Security Team", status: "Escalated", lastUpdated: "2023-04-11" },
    { id: "INC-138", date: "2023-04-10", user: "Aisha", priority: "High", summary: "Service downtime due to network outage", assigned: "Data Team", status: "Open", lastUpdated: "2023-04-10" },
  ]);

  const [editingTicketId, setEditingTicketId] = useState(null);
  const [editingEscalatedId, setEditingEscalatedId] = useState(null);
  const [editForm, setEditForm] = useState({ status: "", assigned: "" });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedTickets, setSelectedTickets] = useState([]);
  const [selectedEscalated, setSelectedEscalated] = useState([]);

  const assignedTeams = [
    "IT Support", "Help Desk", "DBA Team", "Mobile Team",
    "Help Team", "Security Team", "Network Team", "Data Team",
  ];

  const handleStayHere = (e) => e.preventDefault();

  const handleEditTicket = (ticket) => {
    setEditingTicketId(ticket.id);
    setEditingEscalatedId(null);
    setEditForm({ status: ticket.status, assigned: ticket.assigned });
  };

  const handleEditEscalated = (ticket) => {
    setEditingEscalatedId(ticket.id);
    setEditingTicketId(null);
    setEditForm({ status: ticket.status, assigned: ticket.assigned });
  };

  const handleSaveTicket = (id) => {
    const updated = tickets.map((t) =>
      t.id === id ? { ...t, ...editForm, lastUpdated: new Date().toISOString().slice(0, 10) } : t
    );
    setTickets(updated);
    setEditingTicketId(null);
  };

  const handleSaveEscalated = (id) => {
    const updated = escalated.map((t) =>
      t.id === id ? { ...t, ...editForm, lastUpdated: new Date().toISOString().slice(0, 10) } : t
    );
    setEscalated(updated);
    setEditingEscalatedId(null);
  };

  const handleDeleteTicket = (id) => {
    if (window.confirm("Delete this ticket?")) {
      setTickets(tickets.filter((t) => t.id !== id));
    }
  };

  const handleDeleteEscalated = (id) => {
    if (window.confirm("Delete this issue?")) {
      setEscalated(escalated.filter((t) => t.id !== id));
    }
  };

  const filterTickets = (list) =>
    list.filter(
      (t) =>
        (filter === "All" || t.status === filter) &&
        (
          t.id.toLowerCase().includes(search.toLowerCase()) ||
          t.user.toLowerCase().includes(search.toLowerCase()) ||
          t.summary.toLowerCase().includes(search.toLowerCase()) ||
          t.assigned.toLowerCase().includes(search.toLowerCase())
        )
    );

  const filteredTickets = filterTickets(tickets);
  const filteredEscalated = filterTickets(escalated);

  const toggleTicketSelection = (id) =>
    setSelectedTickets((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );

  const toggleSelectAllTickets = () =>
    setSelectedTickets(
      selectedTickets.length === filteredTickets.length ? [] : filteredTickets.map((t) => t.id)
    );

  const handleBulkDeleteTickets = () => {
    if (window.confirm(`Delete ${selectedTickets.length} selected?`)) {
      setTickets(tickets.filter((t) => !selectedTickets.includes(t.id)));
      setSelectedTickets([]);
    }
  };

  const handleBulkStatusChangeTickets = (newStatus) => {
    const updated = tickets.map((t) =>
      selectedTickets.includes(t.id)
        ? { ...t, status: newStatus, lastUpdated: new Date().toISOString().slice(0, 10) }
        : t
    );
    setTickets(updated);
    setSelectedTickets([]);
  };

  const toggleEscalatedSelection = (id) =>
    setSelectedEscalated((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );

  const toggleSelectAllEscalated = () =>
    setSelectedEscalated(
      selectedEscalated.length === filteredEscalated.length
        ? []
        : filteredEscalated.map((e) => e.id)
    );

  const handleBulkDeleteEscalated = () => {
    if (window.confirm(`Delete ${selectedEscalated.length} selected?`)) {
      setEscalated(escalated.filter((e) => !selectedEscalated.includes(e.id)));
      setSelectedEscalated([]);
    }
  };

  const handleBulkStatusChangeEscalated = (newStatus) => {
    const updated = escalated.map((e) =>
      selectedEscalated.includes(e.id)
        ? { ...e, status: newStatus, lastUpdated: new Date().toISOString().slice(0, 10) }
        : e
    );
    setEscalated(updated);
    setSelectedEscalated([]);
  };

  return (
    <div className="tickets-container">
      <aside className="tickets-sidebar">
        <nav className="menu">
          <ul>
            <li><Link to="/admin/dashboard">🏠 Dashboard</Link></li>
            <li><Link to="/admin/new-ticket">➕ Add New Ticket</Link></li>
            <li className="active"><a href="/my-tickets" onClick={handleStayHere}>🎟️ My Tickets</a></li>
            <li><Link to="/admin/escalation">⚠️ Escalate Issue</Link></li>
            <li><Link to="/admin/register-user">🧾 User Registration</Link></li>
            <li><Link to="/admin/users">👥 User Management</Link></li>
            <li><Link to="/admin/reports">📊 Reports</Link></li>
            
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

      <div className="tickets-main">
        <header className="tickets-header">
          <div className="tickets-header-left">
            <img src={logo} alt="Logo" className="tickets-header-logo" />
          </div>
          <div className="tickets-header-right">
            <span className="tickets-greeting">Good Afternoon, Admin</span>
            <img src={profileUser} alt="User Icon" className="tickets-user-icon" />
          </div>
        </header>

        
        {/* Global Filter Bar (applies to both tables) */}
        <div className="filter-bar">
          <input
            type="text"
            placeholder="🔍 Search tickets or issues..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="All">All Status</option>
            <option value="Open">Open</option>
            <option value="Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
            <option value="Escalated">Escalated</option>
          </select>
          <button
            className="reset-btn"
            onClick={() => {
              setSearch("");
              setFilter("All");
            }}
          >
            Reset
          </button>
        </div>

        {/* Bulk Actions for Tickets */}
        {selectedTickets.length > 0 && (
          <div className="bulk-actions">
            <span>{selectedTickets.length} selected</span>
            <button onClick={handleBulkDeleteTickets}>🗑 Bulk Delete</button>
            <select
              onChange={(e) => {
                if (e.target.value) handleBulkStatusChangeTickets(e.target.value);
                e.target.selectedIndex = 0;
              }}
            >
              <option value="">Change Status</option>
              <option value="Open">Open</option>
              <option value="Progress">Progress</option>
              <option value="Resolved">Resolved</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        )}

        {/* My Tickets Table */}
        <div className="tickets-table-container">
          <h2>My Tickets</h2>
          <table>
            <thead>
              <tr>
                <th><input type="checkbox"
                  checked={selectedTickets.length === filteredTickets.length && filteredTickets.length > 0}
                  onChange={toggleSelectAllTickets} /></th>
                <th>Ticket #</th>
                <th>Submitted Date</th>
                <th>User Name</th>
                <th>Priority</th>
                <th>Issue Summary</th>
                <th>Last Updated</th>
                <th>Assigned To</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTickets.length === 0 ? (
                <tr><td colSpan="10">No tickets found.</td></tr>
              ) : (
                filteredTickets.map((t) => (
                  <tr key={t.id}>
                    <td><input type="checkbox"
                      checked={selectedTickets.includes(t.id)}
                      onChange={() => toggleTicketSelection(t.id)} /></td>
                    <td>{t.id}</td>
                    <td>{formatDate(t.date)}</td>
                    <td>{t.user}</td>
                    <td style={{ color: priorityColors[t.priority], fontWeight: 600 }}>{t.priority}</td>
                    <td>{t.summary}</td>
                    <td>{formatDate(t.lastUpdated)}</td>
                    <td>
                      {editingTicketId === t.id ? (
                        <select
                          value={editForm.assigned}
                          onChange={(e) => setEditForm({ ...editForm, assigned: e.target.value })}
                        >
                          {assignedTeams.map((team) => (
                            <option key={team} value={team}>{team}</option>
                          ))}
                        </select>
                      ) : (t.assigned)}
                    </td>
                    <td style={{ color: statusColors[t.status], fontWeight: "bold" }}>
                      {editingTicketId === t.id ? (
                        <select
                          value={editForm.status}
                          onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                        >
                          <option>Open</option>
                          <option>Progress</option>
                          <option>Resolved</option>
                          <option>Closed</option>
                        </select>
                      ) : (t.status)}
                    </td>
                    <td>
                      {editingTicketId === t.id ? (
                        <button className="tickets-save-btn" onClick={() => handleSaveTicket(t.id)}>💾 Save</button>
                      ) : (
                        <button className="tickets-edit-btn" onClick={() => handleEditTicket(t)}>✏️ Edit</button>
                      )}
                      <button className="tickets-delete-btn" onClick={() => handleDeleteTicket(t.id)}>🗑 Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Escalated Issues Table */}
        <div className="tickets-table-container">
          <h2>Escalated Issues Tracker</h2>
          <table>
            <thead>
              <tr>
                <th><input type="checkbox"
                  checked={selectedEscalated.length === filteredEscalated.length && filteredEscalated.length > 0}
                  onChange={toggleSelectAllEscalated} /></th>
                <th>Ticket #</th>
                <th>Submitted Date</th>
                <th>User Name</th>
                <th>Priority</th>
                <th>Issue Summary</th>
                <th>Last Updated</th>
                <th>Assigned To</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEscalated.length === 0 ? (
                <tr><td colSpan="10">No escalated issues found.</td></tr>
              ) : (
                filteredEscalated.map((e) => (
                  <tr key={e.id}>
                    <td><input type="checkbox"
                      checked={selectedEscalated.includes(e.id)}
                      onChange={() => toggleEscalatedSelection(e.id)} /></td>
                    <td>{e.id}</td>
                    <td>{formatDate(e.date)}</td>
                    <td>{e.user}</td>
                    <td style={{ color: priorityColors[e.priority], fontWeight: 600 }}>{e.priority}</td>
                    <td>{e.summary}</td>
                    <td>{formatDate(e.lastUpdated)}</td>
                    <td>
                      {editingEscalatedId === e.id ? (
                        <select
                          value={editForm.assigned}
                          onChange={(ev) => setEditForm({ ...editForm, assigned: ev.target.value })}
                        >
                          {assignedTeams.map((team) => (
                            <option key={team} value={team}>{team}</option>
                          ))}
                        </select>
                      ) : (e.assigned)}
                    </td>
                    <td style={{ color: statusColors[e.status], fontWeight: "bold" }}>
                      {editingEscalatedId === e.id ? (
                        <select
                          value={editForm.status}
                          onChange={(ev) => setEditForm({ ...editForm, status: ev.target.value })}
                        >
                          <option>Open</option>
                          <option>Progress</option>
                          <option>Escalated</option>
                          <option>Resolved</option>
                          <option>Closed</option>
                        </select>
                      ) : (e.status)}
                    </td>
                    <td>
                      {editingEscalatedId === e.id ? (
                        <button className="tickets-save-btn" onClick={() => handleSaveEscalated(e.id)}>💾 Save</button>
                      ) : (
                        <button className="tickets-edit-btn" onClick={() => handleEditEscalated(e)}>✏️ Edit</button>
                      )}
                      <button className="tickets-delete-btn" onClick={() => handleDeleteEscalated(e.id)}>🗑 Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
