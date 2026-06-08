import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SignupPage.css";
import logo from "../../assets/logo21.png";
import signupBg from "../../assets/signup.png"; // ✅ import background

const SignupPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    payrollNumber: "",
    email: "",
    password: "",
    confirmPassword: "",
    department: "",
    directorate: "",
    phoneNumber: "",
    otp: "",
    role: "User",
  });

  const [otpSent, setOtpSent] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSendOTP = () => {
    if (!formData.phoneNumber) {
      alert("Please enter your phone number first.");
      return;
    }
    alert(`OTP sent to ${formData.phoneNumber}`);
    setOtpSent(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    users.push(formData);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful!");
    navigate("/login");
  };

  return (
    <div
      className="login-page"
      style={{
        backgroundImage: `url(${signupBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="overlay"></div>
      <div className="login-card">
        <div className="logo-section">
          <img src={logo} alt="Msaada Desk" className="msaada-logo" />
        </div>

        <h2 className="welcome-title">Create Your Account</h2>
        <p className="welcome-subtitle">
          Join Msaada Desk and get started with our support services
        </p>

        <form className="login-form" onSubmit={handleSubmit}>
          {/* Name */}
          <div className="form-row">
            <div className="form-group">
              <label>First Name *</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Last Name *</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Payroll & Email */}
          <div className="form-row">
            <div className="form-group">
              <label>Payroll Number *</label>
              <input
                type="text"
                name="payrollNumber"
                value={formData.payrollNumber}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Phone & OTP */}
          <label>Phone Number *</label>
          <div className="otp-section">
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              className="otp-btn"
              onClick={handleSendOTP}
              disabled={otpSent}
            >
              {otpSent ? "OTP Sent" : "Send OTP"}
            </button>
          </div>

          {otpSent && (
            <>
              <label>Enter OTP</label>
              <input
                type="text"
                name="otp"
                value={formData.otp}
                onChange={handleChange}
                required
              />
            </>
          )}

          {/* Directorate & Department */}
          <div className="form-row">
            <div className="form-group">
              <label>Directorate *</label>
              <select
                name="directorate"
                value={formData.directorate}
                onChange={handleChange}
                required
              >
                <option value="">Select Directorate</option>
                <option value="D of Immigration S">DIS</option>
                <option value="IPRS">IPRS</option>
                <option value="eCITIZEN">eCITITZEN</option>
                <option value="CRS">CRS</option>
                <option value="Refugee">DRS</option>
                <option value="Nationa Registration Bureu">NRB</option>
              </select>
            </div>
            <div className="form-group">
              <label>Department *</label>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
              >
                <option value="">Select Department</option>
                <option value="HR">Human Resources</option>
                <option value="Finance">Finance</option>
                <option value="IT">IT</option>
                <option value="Support">Support</option>
                <option value="Operations">Operations</option>
              </select>
            </div>
          </div>

          {/* Password */}
          <div className="form-row">
            <div className="form-group">
              <label>Password *</label>
              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="show-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>
            <div className="form-group">
              <label>Confirm Password *</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Terms */}
          <div className="terms-section">
            <input type="checkbox" id="terms" required />
            <label htmlFor="terms">
              I agree to the{" "}
              <a href="#" target="_blank" rel="noopener noreferrer">
                Terms & Conditions
              </a>
            </label>
          </div>

          <button type="submit" className="login-btn">
            SIGN UP
          </button>
        </form>

        <p className="signup-text">
          Already have an account?{" "}
          <a href="#" onClick={() => navigate("/login")}>
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
