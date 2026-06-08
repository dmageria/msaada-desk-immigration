import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./aboutus.css";

// ✅ Images
import logo from "../../assets/logo21.png";
import aboutImg from "../../assets/about.png";
import visionImg from "../../assets/vision.png";
import missionImg from "../../assets/mission.png";
import valuesImg from "../../assets/values.png";
import msaadaDeskLogo from "../../assets/msaadadesklogo.png"; // ✅ new logo

export default function AboutPage() {
  const navigate = useNavigate();

  const scrollToFooter = () => {
    const footer = document.querySelector(".footer");
    if (footer) {
      footer.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="about-page">
      {/* ===== NAVBAR ===== */}
      <nav className="navbar">
        <div className="navbar-left">
          <img
            src={logo}
            alt="Msaada Desk"
            className="logo"
            onClick={() => navigate("/user/dashboard")}
          />
        </div>

        <div className="navbar-links">
          <button className="nav-btn" onClick={() => navigate("/user/dashboard")}>
            Home
          </button>
          <button className="nav-btn" onClick={() => navigate("/user/about")}>
            About
          </button>
         <button className="nav-btn" onClick={() => navigate("/user/submitform")}>
  Services
</button>

          <button className="nav-btn" onClick={scrollToFooter}>
            Contact
          </button>
        </div>

        <button className="login-btn" onClick={() => navigate("/login")}>
          Log out
        </button>
      </nav>

      {/* ===== HERO ===== */}
      <section className="about-hero">
        <img src={aboutImg} alt="About Hero" className="hero-img" />
      </section>

      {/* ===== WHO WE ARE ===== */}
      <section className="about-section">
        <img
          src={msaadaDeskLogo}
          alt="Msaada Desk Logo"
          className="about-top-logo"
        />
        <h2>Who We Are</h2>
        <p>
          <strong>Msaada Desk</strong> is a centralized government help desk
          system designed to simplify access to public services for all citizens,
          residents, and stakeholders. Our platform provides a one-stop support
          center for six critical state departments namely the{" "}
          <strong>State Department for Civil Registration Services (SRS)</strong>,
          <strong> Refugee Services (DRS)</strong>,
          <strong> Immigration Services (DIS)</strong>,
          <strong> Integrated Population Registration System (IPRS)</strong>,
          <strong> National Registration Bureau (NRB)</strong>, and the
          <strong> eCitizen platform</strong> ensuring faster response times,
          transparent processes, and improved service delivery. 
          We exist to make government services <strong>accessible, efficient, and citizen-focused.</strong>
        </p>
      </section>

      {/* ===== VISION / MISSION / VALUES ===== */}
      <section className="about-grid">
        <div className="about-card">
          <img src={visionImg} alt="Vision" className="about-img" />
          <h3>Vision</h3>
          <p>
            To redefine service experiences through innovation, accessibility,
            trust, technology, and lasting value.
          </p>
        </div>
        <div className="about-card">
          <img src={missionImg} alt="Mission" className="about-img" />
          <h3>Mission</h3>
          <p>
            To deliver efficient, citizen-centered support using modern
            technology and transparent processes that meet evolving needs.
          </p>
        </div>
        <div className="about-card">
          <img src={valuesImg} alt="Values" className="about-img" />
          <h3>Values</h3>
          <p>
            Integrity, accountability, excellence, and service to the people 
            ensuring transparency and efficiency in every interaction.
          </p>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div className="footer-left">
          <img src={logo} alt="Msaada Desk" className="footer-logo" />
          <p>
            Msaada Desk is a dedicated help desk supporting individuals with
            immigration-related inquiries in Kenya. We’re here to assist you!
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul>
            <li>Help Request Form</li>
            <li>FAQs</li>
            <li>Support Center</li>
          </ul>
        </div>

        <div className="footer-departments">
          <h4>Departments</h4>
          <ul>
            <li>DRS</li>
            <li>SRS</li>
            <li>IPRS</li>
            <li>DIS</li>
            <li>NRB</li>
            <li>eCitizen</li>
          </ul>
        </div>

        <div>
          <h4>Contact Us</h4>
          <ul>
            <li>ict@immigration.go.ke</li>
            <li>ICT Department, 3rd Floor</li>
            <li>+254 712 345678</li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
