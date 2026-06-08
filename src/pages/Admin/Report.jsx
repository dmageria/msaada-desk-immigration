import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import { FaUserCircle } from "react-icons/fa";
import profileUser from "../../assets/profile-user.png";
import activeImg from "../../assets/active.png";
import solvedImg from "../../assets/solved.png";
import closedImg from "../../assets/closed.png";
import openImg from "../../assets/open.png";
import criticalImg from "../../assets/critical.png";
import highImg from "../../assets/high.png";
import "./report.css";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  LineChart,
  Line,
  ReferenceLine,
  AreaChart,
  Area,
  Legend,
} from "recharts";

export default function Reports() {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  const ticketData = [
    { name: "Active", value: 27, color: "#ef4444" },
    { name: "Solved", value: 18, color: "#3b82f6" },
    { name: "Closed", value: 12, color: "#22c55e" },
    { name: "Open", value: 3, color: "#a855f7" },
    { name: "Critical", value: 5, color: "#f97316" },
    { name: "High", value: 7, color: "#ec4899" },
  ];

  const responseTime = [
    { day: "M", time: 1.2 },
    { day: "T", time: 0.8 },
    { day: "W", time: 2.0 },
    { day: "T", time: 1.5 },
    { day: "F", time: 1.8 },
  ];

  const pieData = [
    { name: "High", value: 40, color: "#ef4444", trend: "⬆️" },
    { name: "Medium", value: 35, color: "#facc15", trend: "➡️" },
    { name: "Low", value: 25, color: "#22c55e", trend: "⬇️" },
  ];

  const issueTrends = [
    { month: "Jan", Active: 40, Closed: 25, Critical: 8, Solved: 35 },
    { month: "Feb", Active: 38, Closed: 30, Critical: 6, Solved: 40 },
    { month: "Mar", Active: 32, Closed: 35, Critical: 5, Solved: 42 },
    { month: "Apr", Active: 45, Closed: 28, Critical: 9, Solved: 30 },
    { month: "May", Active: 36, Closed: 40, Critical: 7, Solved: 38 },
    { month: "Jun", Active: 28, Closed: 42, Critical: 4, Solved: 45 },
  ];

  const avgResponse = (
    responseTime.reduce((sum, entry) => sum + entry.time, 0) / responseTime.length
  ).toFixed(1);

  const commonIssues = [
    { issue: "Login Errors", reports: 24, color: "#3b82f6", trend: "+12%" },
    { issue: "Network Outages", reports: 18, color: "#ef4444", trend: "+7%" },
    { issue: "Software Bugs", reports: 15, color: "#facc15", trend: "0%" },
    { issue: "Hardware Failures", reports: 11, color: "#22c55e", trend: "-4%" },
    { issue: "Access Issues", reports: 9, color: "#a855f7", trend: "+2%" },
  ];

  const handleExportCSV = () => {
    const rows = [["Issue", "Reports", "Trend"]];
    commonIssues.forEach((i) => rows.push([i.issue, i.reports, i.trend]));
    const csvContent =
      "data:text/csv;charset=utf-8," +
      rows.map((r) => r.join(",")).join("\n");
    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "reports.csv";
    link.click();
  };

  const handlePrint = () => window.print();

  const handleExportPDF = () => {
    import("jspdf").then((jsPDF) => {
      const doc = new jsPDF.jsPDF();
      doc.text("Reports Summary", 10, 10);
      doc.text("Generated Report", 10, 20);
      doc.save("report.pdf");
    });
  };

  return (
    <div className="reports-page">
      {/* Sidebar */}
      <aside className="reports-sidebar">
        <nav className="menu">
          <ul>
            <li><Link to="/admin/dashboard">🏠 Dashboard</Link></li>
            <li><Link to="/admin/tickets">🎟️ My Tickets</Link></li>
            <li><Link to="/admin/new-ticket">➕ Add New Ticket</Link></li>
            <li><Link to="/admin/escalation">⚠️ Escalate Issue</Link></li>
            <li><Link to="/admin/register-user">🧾 User Registration</Link></li>
            <li><Link to="/admin/users">👥 User Management</Link></li>
            <li className="active"><Link to="/reports">📊 Reports</Link></li>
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

      {/* Main Section */}
      <div className="reports-main">
        <header className="reports-header">
          <img src={logo} alt="Logo" className="reports-header-logo" />
          <div className="reports-header-right">
            <span className="reports-greeting">Good Afternoon, Admin</span>
            <img src={profileUser} alt="User Icon" className="reports-user-icon" />
          </div>
        </header>

        {/* 🌟 NEW WRAPPER ADDED FOR GLOBAL 80% SCALING 🌟 */}
        <div className="reports-main-content">
        
          <div className="reports-title">
            <h1>Reports</h1>
          </div>

          {/* KPI Bar */}
          <div className="reports-kpi-bar">
            <div className="kpi-item"><span className="kpi-label">📈 SLA Compliance</span><span className="kpi-value gold-text">93%</span></div>
            <div className="kpi-item"><span className="kpi-label">⏱ Avg Resolution Time</span><span className="kpi-value">2.1 hrs</span></div>
            <div className="kpi-item"><span className="kpi-label">😊 Satisfaction</span><span className="kpi-value teal-text">4.8 / 5</span></div>
            <div className="kpi-item"><span className="kpi-label">🧑‍💻 Techs Online</span><span className="kpi-value">8</span></div>
          </div>

          {/* Export Buttons */}
          <div className="export-buttons">
            <button onClick={handleExportPDF}>📄 PDF</button>
            <button onClick={handleExportCSV}>📊 CSV</button>
            <button onClick={handlePrint}>🖨 Print</button>
          </div>

          {/* Tickets Overview + Status Cards */}
          <div className="reports-top-section" style={{ display: "flex", gap: "1.5rem", alignItems: "stretch" }}>
            <div className="reports-chart-box dark-theme" style={{ flex: 1 }}>
              <h3>Tickets Overview</h3>
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={ticketData} barCategoryGap="30%">
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis dataKey="name" stroke="#cbd5e1" />
                  <YAxis stroke="#cbd5e1" />
                  <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderRadius: "8px", border: "none", color: "#f8fafc" }} />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                    {ticketData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="reports-stats-grid" style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1rem" }}>
              {ticketData.map((ticket, index) => (
                <div
                  key={index}
                  className="reports-stat-card"
                  style={{
                    backgroundColor: "#1f2937",
                    border: `1px solid ${ticket.color}40`,
                    boxShadow: `0 0 15px ${ticket.color}40`,
                    padding: "1rem",
                    borderRadius: "10px",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.8rem",
                  }}
                >
                  <img
                    src={[activeImg, solvedImg, closedImg, openImg, criticalImg, highImg][index]}
                    alt={ticket.name}
                    style={{ width: "40px", height: "40px" }}
                  />
                  <div className="stat-text">
                    <h4 style={{ color: ticket.color, margin: 0 }}>{ticket.value}</h4>
                    <span style={{ color: "#fff" }}>{ticket.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Lower Row */}
          <div className="tickets-lower-row" style={{ display: "flex", gap: "1.5rem", marginTop: "2rem" }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
                <div className="ticket-summary-card" style={{ background: "#313234ff", color: "#fff", padding: "1.2rem", borderRadius: "10px", flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>🎫</span><h4>Today's Tickets</h4>
                  </div>
                  <div style={{ marginTop: "0.5rem" }}>
                    <span>Completed</span><span style={{ color: "#22c55e", float: "right" }}>75%</span>
                  </div>
                  <div style={{ background: "#334155", height: "8px", borderRadius: "5px", marginTop: "8px" }}>
                    <div style={{ width: "75%", height: "100%", backgroundColor: "#22c55e", borderRadius: "5px" }}></div>
                  </div>
                  <small style={{ color: "#9ca3af" }}>▲ +12% from yesterday</small>
                </div>

                <div className="ticket-summary-card" style={{ background: "#313234ff", color: "#fff", padding: "1.2rem", borderRadius: "10px", flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>🕓</span><h4>New Tickets</h4>
                  </div>
                  <div style={{ marginTop: "0.5rem" }}>
                    <span>Assigned</span><span style={{ color: "#ef4444", float: "right" }}>6</span>
                  </div>
                  <div style={{ background: "#334155", height: "8px", borderRadius: "5px", marginTop: "8px" }}>
                    <div style={{ width: "60%", height: "100%", backgroundColor: "#ef4444", borderRadius: "5px" }}></div>
                  </div>
                  <small style={{ color: "#9ca3af" }}>▼ -5% from yesterday</small>
                </div>
              </div>

              <div className="reports-chart-box" style={{ backgroundColor: "#0f172a", paddingBottom: "0.5rem" }}>
                <h3>Avg. Response Time</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={responseTime}>
                    <CartesianGrid stroke="#334155" />
                    <XAxis dataKey="day" stroke="#fff" />
                    <YAxis stroke="#fff" />
                    <Tooltip contentStyle={{ backgroundColor: "#1e293b", color: "#fff" }} />
                    <ReferenceLine y={avgResponse} stroke="#38bdf8" strokeDasharray="3 3" label={{ value: `Avg ${avgResponse}h`, position: "right", fill: "#38bdf8" }} />
                    <Line type="monotone" dataKey="time" stroke="#f5c542" strokeWidth={2} dot={{ r: 5, fill: "#f5c542" }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div style={{ flex: 1 }}>
              <div className="reports-chart-box" style={{ backgroundColor: "#0f172a", padding: "1.5rem" }}>
                <h3>Tickets by Priority</h3>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <ResponsiveContainer width="50%" height={280}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {pieData.map((entry, i) => (
                          <Cell key={i} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#1e293b",
                          color: "#fff",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>

                  <div style={{ width: "40%" }}>
                    {pieData.map((item, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", marginBottom: "0.8rem", color: "#e2e8f0" }}>
                        <span style={{ width: "12px", height: "12px", backgroundColor: item.color, borderRadius: "50%", marginRight: "0.5rem" }}></span>
                        <span style={{ flex: 1 }}>{item.name}</span>
                        <strong style={{ marginRight: "0.3rem" }}>{item.value}%</strong>
                        <span>{item.trend}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM SECTION FIX ✅ */}
          <div
            className="reports-bottom-section"
            style={{
              display: "flex",
              gap: "1.5rem",
              marginTop: "2rem",
              alignItems: "stretch",
              minHeight: "420px",
              height: "auto",
              marginBottom: "3rem", // extra breathing room
            }}
            data-aos="fade-up"
          >
            {/* ISSUE TRENDS */}
            <div style={{ flex: 1 }}>
              <div className="reports-chart-box" style={{ backgroundColor: "#0f172a", padding: "1.5rem", height: "100%" }}>
                <h3>📈 Issue Trends Over Time</h3>
                <ResponsiveContainer width="100%" height={350}>
                  <AreaChart data={issueTrends}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                    <XAxis dataKey="month" stroke="#cbd5e1" />
                    <YAxis stroke="#cbd5e1" />
                    <Tooltip contentStyle={{ backgroundColor: "#1e293b", color: "#fff" }} />
                    <Legend />
                    <Area type="monotone" dataKey="Active" stackId="1" stroke="#ef4444" fill="#ef444450" />
                    <Area type="monotone" dataKey="Closed" stackId="1" stroke="#22c55e" fill="#22c55e50" />
                    <Area type="monotone" dataKey="Critical" stackId="1" stroke="#f97316" fill="#f9731650" />
                    <Area type="monotone" dataKey="Solved" stackId="1" stroke="#3b82f6" fill="#3b82f650" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* COMMON ISSUES */}
            <div style={{ flex: 1 }}>
              <div className="reports-chart-box" style={{ backgroundColor: "#0f172a", padding: "1.5rem", height: "100%" }}>
                <h3>⚙️ Most Common Issues</h3>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart layout="vertical" data={commonIssues}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis type="number" stroke="#cbd5e1" />
                    <YAxis dataKey="issue" type="category" stroke="#cbd5e1" width={130} />
                    <Tooltip contentStyle={{ backgroundColor: "#1e293b", color: "#fff" }} />
                    <Bar dataKey="reports" radius={[0, 10, 10, 0]}>
                      {commonIssues.map((item, i) => (
                        <Cell key={i} fill={item.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
                <ul className="common-issues-list" style={{ marginTop: "1rem", color: "#e2e8f0" }}>
                  {commonIssues.map((i, idx) => (
                    <li key={idx} style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.4rem" }}>
                      <span>{i.issue}</span>
                      <span>{i.trend}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          
        </div> 
      </div>
    </div>
  );
}