import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";
import userImg from "../../assets/profile-user.png";
import bgImage from "../../assets/office.png";
import { FaUserCircle } from "react-icons/fa";
import { addUser } from "../../utils/userStorage";
import "./UserRegistration.css";

const UserRegistration = () => {
  const navigate = useNavigate();

  const today = new Date();
  const minAgeDate = new Date(
    today.getFullYear() - 18,
    today.getMonth(),
    today.getDate()
  )
    .toISOString()
    .split("T")[0];

  const defaultForm = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "+254",
    dob: "",
    gender: "",
    role: "",
    payroll: "",
    directorate: "",
    department: "",
    floor: "",
    room: "",
    password: "",
    confirmPassword: "",
  };

  const [formData, setFormData] = useState(defaultForm);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Enforce numeric inputs where required
    if (["payroll", "floor", "room"].includes(name)) {
      if (!/^\d*$/.test(value)) return; // only digits allowed
    }

    // Restrict phone to +254 and 9 extra digits
    if (name === "phone") {
      if (!value.startsWith("+254")) return;
      if (!/^\+254\d{0,9}$/.test(value)) return; // +254 + up to 9 digits
    }

    setFormData({ ...formData, [name]: value });
  };

  const validatePassword = (password) => {
    const strongPasswordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()?><]).{8,}$/;
    return strongPasswordRegex.test(password);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    // Email validation
    if (!formData.email.includes("@")) {
      newErrors.email = "Enter a valid email address.";
    }

    // Phone validation
    if (!/^\+254\d{9}$/.test(formData.phone)) {
      newErrors.phone =
        "Phone number must start with +254 and have 9 digits after it.";
    }

    // Date of birth validation
    if (!formData.dob) {
      newErrors.dob = "Date of Birth is required.";
    } else if (formData.dob > minAgeDate) {
      newErrors.dob = "User must be at least 18 years old.";
    }

    // Payroll validation
    if (!formData.payroll) {
      newErrors.payroll = "Payroll number is required.";
    } else if (formData.payroll.length > 11) {
      newErrors.payroll = "Payroll number must be 11 digits or fewer.";
    }

    // Password validation
    if (!validatePassword(formData.password)) {
      newErrors.password =
        "Password must include uppercase, lowercase, number, special character, and be at least 8 characters.";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newUser = {
      id: Date.now(),
      firstName: formData.firstName,
      lastName: formData.lastName,
      payroll: formData.payroll,
      floor: formData.floor,
      dept: formData.department,
      room: formData.room,
      email: formData.email,
      role: formData.role,
      status: "Active",
      created: new Date().toISOString().split("T")[0],
    };

    addUser(newUser);

    alert("✅ User registered successfully!");
    setErrors({});
    setFormData({ ...defaultForm }); // reset all fields
    navigate("/admin/users");
  };

  const showExtraFields =
    formData.role === "Technician" ||
    formData.role === "User" ||
    formData.role === "Admin";

  return (
    <div className="ticketpage-container">
      {/* ===== TOP BAR ===== */}
      <div className="ticketpage-topbar">
        <div className="ticketpage-topbar-left">
          <img src={logo} alt="Logo" className="ticketpage-topbar-logo" />
        </div>
        <div className="ticketpage-topbar-user">
                    <span>Good Afternoon, Admin</span>
                    <img src={userImg} alt="User" className="ticketpage-user-img" />
        </div>
      </div>

      {/* ===== SIDEBAR ===== */}
      <aside className="ticketpage-sidebar">
        <nav>
          <ul>
            <li onClick={() => navigate("/admin/dashboard")}>🏠 Dashboard</li>
            <li onClick={() => navigate("/admin/new-ticket")}>➕ Add New Ticket</li>
            <li onClick={() => navigate("/admin/tickets")}>🎟️ My Tickets</li>
            <li onClick={() => navigate("/admin/escalation")}>⚠️ Escalate Issue</li>
             <li
        className="active" onClick={() => navigate("/admin/register-user")}>  🧾 User Registration
      </li>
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

      {/* ===== MAIN SECTION ===== */}
      <div
        className="ticketpage-main"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundAttachment: "fixed",
        }}
      >
        <div className="ticketpage-form-wrapper">
          <h2>Create User Account</h2>
          <p>Welcome Admin, please create an account below.</p>

          <form onSubmit={handleSubmit}>
            {/* PERSONAL INFO */}
            <div className="ticketpage-row">
              <div className="ticketpage-col">
                <label>
                  First Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Enter first name"
                  required
                />
              </div>

              <div className="ticketpage-col">
                <label>
                  Last Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Enter last name"
                  required
                />
              </div>
            </div>

            {/* EMAIL + PHONE */}
            <div className="ticketpage-row">
              <div className="ticketpage-col">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter valid email"
                  required
                />
                {errors.email && <p className="error-text">{errors.email}</p>}
              </div>

              <div className="ticketpage-col">
                <label>Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+254XXXXXXXXX"
                  required
                />
                {errors.phone && <p className="error-text">{errors.phone}</p>}
              </div>
            </div>

            {/* DOB + Gender */}
            <div className="ticketpage-row">
              <div className="ticketpage-col">
                <label>Date of Birth</label>
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  max={minAgeDate}
                />
                {errors.dob && <p className="error-text">{errors.dob}</p>}
              </div>

              <div className="ticketpage-col">
                <label>Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                >
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>
            </div>

            {/* ROLE */}
            <div className="ticketpage-row">
              <div className="ticketpage-col">
                <label>Role</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                >
                  <option value="">Select Role</option>
                  <option>Admin</option>
                  <option>Technician</option>
                  <option>User</option>
                </select>
              </div>
            </div>

            {/* CONDITIONAL FIELDS */}
            {showExtraFields && (
              <>
                <div className="ticketpage-row">
                  <div className="ticketpage-col">
                    <label>Directorate</label>
                    <select
                      name="directorate"
                      value={formData.directorate}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Directorate</option>
                      <option>DIS</option>
                      <option>DRS</option>
                      <option>CRS</option>
                      <option>IPRS</option>
                      <option>ECITIZEN</option>
                      <option>NRB</option>
                    </select>
                  </div>
                  <div className="ticketpage-col">
                    <label>Department</label>
                    <input
                      type="text"
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      placeholder="Enter department"
                    />
                  </div>
                </div>

                <div className="ticketpage-row">
                  <div className="ticketpage-col">
                    <label>Floor No.</label>
                    <input
                      type="text"
                      name="floor"
                      value={formData.floor}
                      onChange={handleChange}
                      placeholder="Enter floor number"
                    />
                  </div>
                  <div className="ticketpage-col">
                    <label>Room No.</label>
                    <input
                      type="text"
                      name="room"
                      value={formData.room}
                      onChange={handleChange}
                      placeholder="Enter room number"
                    />
                  </div>
                </div>
              </>
            )}

            {/* PAYROLL */}
            <div className="ticketpage-row">
              <div className="ticketpage-col">
                <label>Payroll Number</label>
                <input
                  type="text"
                  name="payroll"
                  value={formData.payroll}
                  onChange={handleChange}
                  placeholder="Enter payroll number"
                  required
                />
                {errors.payroll && (
                  <p className="error-text">{errors.payroll}</p>
                )}
              </div>
            </div>

            {/* PASSWORD FIELDS */}
            <div className="ticketpage-row">
              <div className="ticketpage-col">
                <label>Password</label>
                <div className="password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                    required
                  />
                  <button
                    type="button"
                    className="show-password-btn"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "🙈 Hide" : "👁️ Show"}
                  </button>
                </div>
                {errors.password && (
                  <p className="error-text">{errors.password}</p>
                )}
              </div>

              <div className="ticketpage-col">
                <label>Confirm Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  required
                />
                {errors.confirmPassword && (
                  <p className="error-text">{errors.confirmPassword}</p>
                )}
              </div>
            </div>

            <button type="submit" className="ticketpage-submit-btn">
              Create Account
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UserRegistration;
