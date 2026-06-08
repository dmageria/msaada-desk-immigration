import React, { useEffect, useState } from "react";
import "./UserManagement.css";
import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import { FiEdit2, FiTrash2, FiSearch } from "react-icons/fi";
import logo from "../../assets/logo.png";
import { readUsers, writeUsers } from "../../utils/userStorage";

function UserManagement() {
  const navigate = useNavigate();

  const [users, setUsers] = useState(() => readUsers());

  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", payroll: "", floor: "",
    dept: "", room: "", email: "", role: "", status: "", created: ""
  });
  const [search, setSearch] = useState("");
  const [filterDept, setFilterDept] = useState("");

  const filteredUsers = users.filter(
    (user) =>
      (user.firstName.toLowerCase().includes(search.toLowerCase()) ||
        user.lastName.toLowerCase().includes(search.toLowerCase())) &&
      (filterDept === "" || user.dept === filterDept)
  );

  useEffect(() => {
    writeUsers(users);
  }, [users]);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user.id);
    setFormData(user);
  };

  const handleSave = () => {
    setUsers(users.map((u) => (u.id === editingUser ? formData : u)));
    setEditingUser(null);
  };

  const handleCancel = () => setEditingUser(null);

  const totalUsers = users.length;
  const totalDepartments = [...new Set(users.map((u) => u.dept))].length;
  const activeUsers = users.filter((u) => u.status === "Active").length;

  return (
    <div className="tech-dashboard">
      {/* ===== Topbar - Height adjusted in CSS ===== */}
      <header className="tech-topbar">
        <div className="topbar-left">
          <img src={logo} alt="MsaadaDesk Logo" className="topbar-logo" />
        </div>
        <div className="tech-user-info">
          <span>Good Afternoon, Admin</span>
          <FaUserCircle size={32} color="#333" />
        </div>
      </header>

      {/* ===== Body ===== */}
      <div className="tech-body">
        {/* ===== Sidebar - Width adjusted in CSS ===== */}
        <aside className="tech-sidebar">
          <ul className="tech-menu">
            <li><Link to="/admin/dashboard">🏠 Dashboard</Link></li>
            <li><Link to="/admin/new-ticket">➕ Add New Ticket</Link></li>
            <li><Link to="/admin/tickets">🎟️ My Tickets</Link></li>
            <li><Link to="/admin/escalation">⚠️ Escalate Issue</Link></li>
            <li><Link to="/admin/register-user">🧾 User Registration</Link></li>
            <li className="active"><Link to="/admin/users">👥 User Management</Link></li>
            <li><Link to="/admin/reports">📊 Reports</Link></li>
          </ul>

          {/* === Admin Info at bottom === */}
            <div className="sidebar-admin">
              <FaUserCircle size={32} color="#333" />
              <div className="admin-details">
                <span className="admin-name">Admin</span>
                <span className="admin-role">System Administrator</span>
              </div>
            </div>
        </aside>

        {/* ===== Main Section (Container) ===== */}
        <main className="tech-main">
          {/* ====================================================
            ⭐ NEW WRAPPER ADDED FOR GLOBAL 80% SCALING ⭐
            This div's CSS (transform: scale(0.8);) shrinks 
            everything inside it by 20% to achieve the 
            "Zoom 80" look when the browser is at "Zoom 100".
            ====================================================
          */}
          <div className="tech-main-content"> 
            
            {/* === Quick Stats === */}
            <div className="stats-container">
              <div className="stat-card users">
                <div className="stat-icon">👥</div>
                <div className="stat-info">
                  <h3>{totalUsers}</h3>
                  <p>Total Users</p>
                </div>
              </div>
              <div className="stat-card departments">
                <div className="stat-icon">🏢</div>
                <div className="stat-info">
                  <h3>{totalDepartments}</h3>
                  <p>Total Departments</p>
                </div>
              </div>
              <div className="stat-card active">
                <div className="stat-icon">🟢</div>
                <div className="stat-info">
                  <h3>{activeUsers}</h3>
                  <p>Active Users</p>
                </div>
              </div>
            </div>

            {/* === User Table === */}
            <div className="table-container">
              <div className="table-header">
                <h2>👥 User Management</h2>

                <div className="filter-bar">
                  <div className="filter-left">
                    <div className="search-box">
                      <FiSearch className="search-icon" />
                      <input
                        type="text"
                        placeholder="Search by name..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                    </div>

                    <select
                      value={filterDept}
                      onChange={(e) => setFilterDept(e.target.value)}
                      className="filter-select"
                    >
                      <option value="">All Departments</option>
                      <option value="HR">HR</option>
                      <option value="Finance">Finance</option>
                      <option value="IT">IT</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Support">Support</option>
                    </select>
                  </div>

                  <button
                    className="create-user-btn"
                    onClick={() => navigate("/admin/register-user")}
                  >
                    ➕ Create User
                  </button>
                </div>
              </div>

              {/* === Table === */}
              <table className="user-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email</th>
                    <th>Payroll #</th>
                    <th>Department</th>
                    <th>Floor</th>
                    <th>Counter/Room</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Date Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user, index) => (
                    <tr key={user.id} className={index % 2 === 0 ? "even" : "odd"}>
                      {editingUser === user.id ? (
                        <>
                          <td>{index + 1}</td>
                          {Object.keys(formData).map((key) =>
                            key !== "id" ? (
                              <td key={key}>
                                <input
                                  value={formData[key]}
                                  onChange={(e) =>
                                    setFormData({ ...formData, [key]: e.target.value })
                                  }
                                />
                              </td>
                            ) : null
                          )}
                          <td>
                            <button className="icon-btn save" onClick={handleSave}>💾 Save</button>
                            <button className="icon-btn cancel" onClick={handleCancel}>✖ Cancel</button>
                          </td>
                        </>
                      ) : (
                        <>
                          <td>{index + 1}</td>
                          <td>{user.firstName}</td>
                          <td>{user.lastName}</td>
                          <td>{user.email}</td>
                          <td>{user.payroll}</td>
                          <td>{user.dept}</td>
                          <td>{user.floor}</td>
                          <td>{user.room}</td>
                          <td>{user.role}</td>
                          <td><span className={`status ${user.status.toLowerCase()}`}>{user.status}</span></td>
                          <td>{user.created}</td>
                          <td>
                            <button className="icon-btn edit" onClick={() => handleEdit(user)}><FiEdit2 /> Edit</button>
                            <button className="icon-btn delete" onClick={() => handleDelete(user.id)}><FiTrash2 /> Delete</button>
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
          </div> {/* END of .tech-main-content */}
        </main>
      </div>
    </div>
  );
}

export default UserManagement;
