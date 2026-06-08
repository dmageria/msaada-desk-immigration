import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import "./AdminTicket.css";

// ✅ Import images
import logo from "../../assets/logo.png";
import profileUser from "../../assets/profile-user.png";
import submitFormBg from "../../assets/submitform.png";

const SubmitForm = () => {
  const navigate = useNavigate();
  const location = useLocation(); // ✅ For highlighting active menu

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    directorate: "",
    department: "",
    office: "",
    room: "",
    issueCategory: "",
    issueSubCategory: "",
    priority: "",
    details: "",
    file: null,
    technician: "",
  });

  // ✅ Directorate and Department Options
  const directorateOptions = ["CRS", "DRS", "IPRS", "DIS", "NRB", "eCITIZEN"];

  const departmentsByDirectorate = {
    CRS: ["Finance", "Procurement", "Administration", "ICT Support"],
    DRS: ["Data Management", "Records", "Customer Support"],
    IPRS: ["Identity Verification", "System Maintenance", "Database Operations"],
    DIS: [
      "ICT",
      "Passport",
      "FNS",
      "Procurement",
      "HR",
      "Finance",
      "DGS",
      "Communications",
      "Border Mgt",
    ],
    NRB: ["National ID", "Registration", "Operations"],
    eCITIZEN: ["Online Services", "Portal Support", "Integration Team"],
  };

  // ✅ Office and Room Options
  const officeOptions = ["Ground Floor", "1st Floor", "2nd Floor", "3rd Floor", "4th Floor"];

  const roomsByOffice = {
    "Ground Floor": ["Room 001", "Room 002", "Room 003", "Server Room"],
    "1st Floor": ["Room 101", "Room 102", "Room 103", "Conference 1"],
    "2nd Floor": ["Room 201", "Room 202", "Room 203", "Conference 2"],
    "3rd Floor": ["Room 301", "Room 302", "Room 303", "IT Support"],
    "4th Floor": ["Room 401", "Room 402", "Room 403", "Admin Office"],
  };

  // ✅ Issue categories and solutions
  const issueOptions = {
    "Windows and Office": ["MS Word", "Excel", "Outlook", "Other"],
    "Computer / CPU Issue": ["Slow Performance", "Not Booting", "Overheating", "Other"],
    "Network & Internet Connection": ["WiFi", "LAN", "No Internet Access", "Other"],
    "Phones and VoIP": ["No Dial Tone", "Call Drop", "Voicemail Issue", "Other"],
    "Forgot Password": ["Email Password", "System Login", "Other"],
    PRINTERS: ["Not Printing", "Paper Jam", "Low Toner", "Other"],
    "TERMINAL (POS) PRINTERS": ["Not Printing", "Paper Jam", "Other"],
    Other: ["Custom Issue"],
  };

  const solutions = {
    "MS Word": [
      "Restart MS Word and check if the issue persists.",
      "Disable add-ins that may cause slow performance.",
      "Repair Office installation via Control Panel.",
      "Ensure latest Office updates are installed.",
    ],
    Excel: [
      "Check for large formulas or macros slowing performance.",
      "Clear formatting if file size is too large.",
      "Repair Office installation via Control Panel.",
      "Enable AutoRecover to prevent data loss.",
    ],
    Outlook: [
      "Check internet connection.",
      "Remove and re-add your email account.",
      "Clear Outlook cache and old PST files.",
      "Ensure mailbox isn’t full.",
    ],
    Other: [
      "Restart the application.",
      "Update to the latest version.",
      "Contact IT support with full details.",
    ],
    "Slow Performance": [
      "Close unnecessary background apps.",
      "Check Task Manager for high CPU/memory usage.",
      "Run a virus scan.",
      "Consider upgrading RAM or SSD.",
    ],
    "Not Booting": [
      "Check if power cables are connected.",
      "Try removing any external USB drives.",
      "Restart PC and boot into Safe Mode.",
      "Contact IT for hardware inspection.",
    ],
    Overheating: [
      "Ensure ventilation is not blocked.",
      "Clean dust from fans and vents.",
      "Check CPU/GPU temperature in BIOS.",
      "Use a cooling pad if on a laptop.",
    ],
    WiFi: [
      "Restart your router and reconnect.",
      "Forget and re-add the WiFi network.",
      "Check if other devices can connect.",
      "Run Windows Network Troubleshooter.",
    ],
    LAN: [
      "Ensure LAN cable is firmly connected.",
      "Try another LAN port on switch/router.",
      "Check IP settings (set to automatic).",
      "Replace faulty network cable.",
    ],
    "No Internet Access": [
      "Restart modem and router.",
      "Check if service provider is down.",
      "Ping Google (8.8.8.8) to test connection.",
      "Renew IP using 'ipconfig /release' and 'ipconfig /renew'.",
    ],
    "No Dial Tone": [
      "Ensure phone is plugged into the correct port.",
      "Restart VoIP phone.",
      "Check if the line is muted or disabled.",
      "Contact network admin if issue persists.",
    ],
    "Call Drop": [
      "Check internet stability.",
      "Use wired network instead of WiFi.",
      "Update VoIP software/firmware.",
      "Report recurring issues to IT.",
    ],
    "Voicemail Issue": [
      "Reset voicemail password if forgotten.",
      "Ensure mailbox isn’t full.",
      "Check voicemail configuration.",
      "Reboot phone and test again.",
    ],
    "Email Password": [
      "Use the ‘Forgot Password’ option in Outlook/Webmail.",
      "Reset password via IT support.",
      "Ensure new password meets security policy.",
      "Update saved password in all devices.",
    ],
    "System Login": [
      "Use the password reset option if available.",
      "Contact IT for account reset.",
      "Check if Caps Lock/Num Lock is on.",
      "Ensure account isn’t locked due to failed attempts.",
    ],
    "Not Printing": [
      "Check if printer is powered on.",
      "Ensure printer is set as default.",
      "Clear print queue and try again.",
      "Check printer connection (USB/LAN/WiFi).",
    ],
    "Paper Jam": [
      "Turn off printer and remove jammed paper.",
      "Check all trays and rollers.",
      "Do not pull paper too hard to avoid damage.",
      "Restart printer after clearing jam.",
    ],
    "Low Toner": [
      "Check toner levels in printer settings.",
      "Shake toner cartridge gently to redistribute ink.",
      "Replace toner if levels are critically low.",
      "Order replacement from IT supplies.",
    ],
    "TERMINAL (POS) PRINTERS": [
      "Ensure POS printer is connected securely.",
      "Check if there’s enough paper in the tray.",
      "Clean printer rollers.",
      "Restart POS terminal and printer.",
    ],
    "Custom Issue": [
      "Provide detailed description of the issue.",
      "Attach screenshots or error messages.",
      "Check system logs for errors.",
      "Escalate to IT if unresolved.",
    ],
  };

  // ✅ Handle input changes
  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData({
      ...formData,
      [name]: type === "file" ? files[0] : value,
    });
  };

  // ✅ Form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const isFormValid =
      formData.firstName &&
      formData.lastName &&
      formData.directorate &&
      formData.department &&
      formData.office &&
      formData.room &&
      formData.issueCategory &&
      formData.issueSubCategory;

    if (isFormValid) {
      console.log("✅ Form Submitted Successfully", formData);
      navigate("/success");
    } else {
      console.log("❌ Form Submission Failed");
      navigate("/unsuccessful");
    }
  };

  return (
    <div className="ticketpage-container">
      {/* ✅ TOP BAR */}
      <header className="ticketpage-topbar">
        <div className="ticketpage-topbar-left">
          <img src={logo} alt="Logo" className="ticketpage-topbar-logo" />
        </div>
        <div className="ticketpage-topbar-user">
          <span>Good Afternoon, Admin</span>
          <img src={profileUser} alt="User" className="ticketpage-user-img" />
        </div>
      </header>

      {/* ✅ SIDEBAR */}
      <aside className="ticketpage-sidebar">
        <div className="ticketpage-menu">
          <ul>
            <li
              className={location.pathname === "/admin/dashboard" ? "active" : ""}
              onClick={() => navigate("/admin/dashboard")}
            >
              🏠 Dashboard
            </li>

            <li
              className={location.pathname === "/admin/new-ticket" ? "active" : ""}
              onClick={() => navigate("/admin/new-ticket")}
            >
              ➕ Add New Ticket
            </li>

            <li
              className={location.pathname === "/admin/tickets" ? "active" : ""}
              onClick={() => navigate("/admin/tickets")}
            >
              🎟️ My Tickets
            </li>

            <li
              className={location.pathname === "/admin/escalation" ? "active" : ""}
              onClick={() => navigate("/admin/escalation")}
            >
              ⚠️ Escalate Issue
            </li>

            <li
              className={location.pathname === "/admin/register-user" ? "active" : ""}
              onClick={() => navigate("/admin/register-user")}
            >
              🧾 User Registration
            </li>

            <li
              className={location.pathname === "/admin/users" ? "active" : ""}
              onClick={() => navigate("/admin/users")}
            >
              👥 User Management
            </li>

            <li
              className={location.pathname === "/admin/reports" ? "active" : ""}
              onClick={() => navigate("/admin/reports")}
            >
              📊 Reports
            </li>
          </ul>
        </div>

        {/* ✅ Admin info (Sticky Bottom) */}
        <div className="ticketpage-adminbox">
          <FaUserCircle size={36} color="#ccc" className="ticketpage-admin-avatar" />
          <div className="ticketpage-admin-details">
            <span className="ticketpage-admin-name">Admin</span>
            <span className="ticketpage-admin-role">System Administrator</span>
          </div>
        </div>
      </aside>

      {/* ✅ MAIN CONTENT */}
      <main className="ticketpage-main" style={{ backgroundImage: `url(${submitFormBg})` }}>
        <div className="ticketpage-form-wrapper">
          <h2>Submit your Ticket</h2>
          <p>Please fill out this form to help us address your IT issue efficiently</p>

          <form onSubmit={handleSubmit}>
            <label>
              CREATED BY <span className="required">*</span>
            </label>
            <div className="ticketpage-row">
              <input
                type="text"
                name="technician"
                placeholder="Admin"
                value={formData.technician}
                onChange={handleChange}
                required
              />
            </div>

            {/* Staff Name */}
            <label>
              STAFF NAME <span className="required">*</span>
            </label>
            <div className="ticketpage-row">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>

            {/* Directorate & Department */}
            <div className="ticketpage-row">
              <div className="ticketpage-col">
                <label>
                  DIRECTORATE INFO <span className="required">*</span>
                </label>
                <select
                  name="directorate"
                  value={formData.directorate}
                  onChange={handleChange}
                  required
                >
                  <option value="">Please Select</option>
                  {directorateOptions.map((dir, idx) => (
                    <option key={idx} value={dir}>
                      {dir}
                    </option>
                  ))}
                </select>
              </div>

              <div className="ticketpage-col">
                <label>
                  DEPARTMENT INFO <span className="required">*</span>
                </label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                  disabled={!formData.directorate}
                >
                  <option value="">Please Select</option>
                  {formData.directorate &&
                    departmentsByDirectorate[formData.directorate]?.map((dept, idx) => (
                      <option key={idx} value={dept}>
                        {dept}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            {/* Office & Room */}
            <div className="ticketpage-row">
              <div className="ticketpage-col">
                <label>
                  OFFICE INFO <span className="required">*</span>
                </label>
                <select
                  name="office"
                  value={formData.office}
                  onChange={handleChange}
                  required
                >
                  <option value="">Please Select</option>
                  {officeOptions.map((office, idx) => (
                    <option key={idx} value={office}>
                      {office}
                    </option>
                  ))}
                </select>
              </div>

              <div className="ticketpage-col">
                <label>
                  ROOM INFO <span className="required">*</span>
                </label>
                <select
                  name="room"
                  value={formData.room}
                  onChange={handleChange}
                  required
                  disabled={!formData.office}
                >
                  <option value="">Please Select</option>
                  {formData.office &&
                    roomsByOffice[formData.office]?.map((room, idx) => (
                      <option key={idx} value={room}>
                        {room}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            {/* Issue Details */}
            <label>
              ISSUE DETAILS <span className="required">*</span>
            </label>
            <div className="ticketpage-row">
              <select
                name="issueCategory"
                value={formData.issueCategory}
                onChange={handleChange}
                required
              >
                <option value="">Please Select</option>
                {Object.keys(issueOptions).map((category, idx) => (
                  <option key={idx} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              <select
                name="issueSubCategory"
                value={formData.issueSubCategory}
                onChange={handleChange}
                required
                disabled={!formData.issueCategory}
              >
                <option value="">Please Select</option>
                {formData.issueCategory &&
                  issueOptions[formData.issueCategory].map((sub, idx) => (
                    <option key={idx} value={sub}>
                      {sub}
                    </option>
                  ))}
              </select>
            </div>

            {/* FAQs */}
            {formData.issueSubCategory && solutions[formData.issueSubCategory] && (
              <div className="ticketpage-faqs">
                <label>FAQs / Suggested Solutions</label>
                <ul>
                  {solutions[formData.issueSubCategory].map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Priority */}
            <label>Priority</label>
            <div className="ticketpage-priority">
              {["Urgent", "Medium", "Low"].map((level) => (
                <label key={level}>
                  <input
                    type="radio"
                    name="priority"
                    value={level}
                    checked={formData.priority === level}
                    onChange={handleChange}
                  />{" "}
                  {level === "Medium" ? "Good to Do / Medium" : level}
                </label>
              ))}
            </div>

            {/* Additional Details */}
            <label>Give Additional details of the issue</label>
            <textarea
              name="details"
              rows="5"
              value={formData.details}
              onChange={handleChange}
            ></textarea>

            {/* File Upload */}
            <div className="ticketpage-row">
              <label>Supporting Document:</label>
              <input type="file" name="file" onChange={handleChange} />
            </div>

            {/* Submit Button */}
            <button type="submit" className="ticketpage-submit-btn">
              Submit
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default SubmitForm;
