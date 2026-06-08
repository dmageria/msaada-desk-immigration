import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

import heroImg from "../../assets/heroImg.png";
import logo from "../../assets/logo.png";
import humanIcon from "../../assets/humanIcon.png";
import practicalIcon from "../../assets/practicalIcon.png";
import standardIcon from "../../assets/standardIcon.png";

const Dashboard = () => {
  const navigate = useNavigate();

  const scrollToFooter = () => {
    const footer = document.querySelector(".footer");
    if (footer) footer.scrollIntoView({ behavior: "smooth" });
  };

  // ✅ Handle My Tickets navigation based on login state
  const handleMyTicketsClick = () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (isLoggedIn) {
      navigate("/user/tickets");
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="dashboard">

      {/* ===== NAVBAR ===== */}
      <header className="navbar">
        <div className="navbar-left">
          <img
            src={logo}
            alt="Msaada Desk"
            className="logo"
            onClick={() => navigate("/user/dashboard")}
          />
        </div>

        <nav className="navbar-links">
          <button onClick={() => navigate("/user/dashboard")} className="nav-btn">Home</button>
          <button onClick={() => navigate("/user/about")} className="nav-btn">About</button>
          <button onClick={() => navigate("/user/submitform")} className="nav-btn">Services</button>
          <button onClick={scrollToFooter} className="nav-btn">Contact</button>
        </nav>

        <button className="login-btn" onClick={() => navigate("/login")}>
          Logout
        </button>
      </header>

      {/* ===== HERO SECTION ===== */}
      <section className="hero">
        <img src={heroImg} alt="Team working" className="hero-img" />
        <div className="hero-overlay">
          <section className="ticket-actions">
            <div className="ticket-card" onClick={() => navigate("/user/submitform")}>
              <h4>Submit a Ticket 📩</h4>
              <p>Send a new support request to our help desk</p>
            </div>

            <div className="ticket-card" onClick={() => navigate("/user/tickets")}>
              <h4>My Tickets 📂</h4>
              <p>View all of your previous tickets</p>
            </div>
          </section>
        </div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section className="services">
        <h2 className="services-title">Our Services</h2>
        <p className="services-subtitle">
          We believe your technology, <strong>and the people that support it</strong>,
          should make life easier, not harder.
        </p>

        <div className="services-cards">
          <div className="service-card">
            <img src={humanIcon} alt="Human First" className="service-icon" />
            <h3>Human First</h3>
            <p>
              Our support always starts, and ends, with people. We listen carefully,
              communicate clearly, and strive to make every interaction helpful and human.
            </p>
          </div>

          <div className="service-card">
            <img src={practicalIcon} alt="Practical Solutions" className="service-icon" />
            <h3>Practical Solutions</h3>
            <p>
              No fluff or unnecessary add-ons. We focus on what truly works for your
              business, delivering solutions that fit real challenges seamlessly.
            </p>
          </div>

          <div className="service-card">
            <img src={standardIcon} alt="National Standards" className="service-icon" />
            <h3>National Standards</h3>
            <p>
              Thanks to our broad reach, you can trust that the service you receive
              meets consistent quality benchmarks. We bring best-in-class tools,
              resources, and expertise.
            </p>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div className="footer-left">
          <img src={logo} alt="Msaada Desk" className="footer-logo" />
          <p>
            Msaada Desk is a dedicated help desk designed to support individuals with
            immigration-related inquiries in Kenya. We're here to assist you!
          </p>
        </div>

        <div className="footer-center">
          <h4>Quick Links</h4>
          <ul>
            <li onClick={() => navigate("/user/submitform")}>Help Request Form</li>
            <li>FAQs</li>
            <li>Support Center</li>
          </ul>
        </div>

        <div className="footer-departments">
          <h4>Departments</h4>
          <ul>
            <li>DRS</li>
            <li>CRS</li>
            <li>IPRS</li>
            <li>DIS</li>
            <li>NRB</li>
            <li>eCitizen</li>
          </ul>
        </div>

        <div className="footer-right">
          <h3>Visit Us</h3>
          <p>Nyayo House ICT Department, 3rd Floor</p>
          <h4>Contact Us</h4>
          <p>ict@immigration.go.ke</p>
          <p>+254 712 345678</p>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
