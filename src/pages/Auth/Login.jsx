import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import logo from "../../assets/logo21.png";
import bgImage from "../../assets/nairobi.png";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("User");
  const [payroll, setPayroll] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // Preload test users into localStorage
  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.length === 0) {
      localStorage.setItem(
        "users",
        JSON.stringify([
          { role: "Admin", payrollNumber: "ADMIN001", password: "admin123" },
          { role: "Technician", payrollNumber: "TECH001", password: "tech123" },
          { role: "User", payrollNumber: "USER001", password: "user123" },
        ])
      );
    }
  }, []);

  const togglePassword = () => setShowPassword(!showPassword);

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const foundUser = users.find(
      (u) => u.payrollNumber === payroll && u.password === password
    );

    if (foundUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(foundUser));

      // Redirect based on role
      switch (foundUser.role) {
        case "Admin":
          navigate("/admin/dashboard");
          break;
        case "Technician":
          navigate("/tech/dashboard");
          break;
        default:
          navigate("/user/dashboard");
      }
    } else {
      alert("Invalid payroll number or password!");
    }
  };

  return (
    <div
      className="msaada-login-page"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="msaada-overlay"></div>

      <div className="msaada-login-card">
        <div className="msaada-logo-section">
          <img src={logo} alt="Msaada Desk" className="msaada-logo" />
        </div>

        <h3 className="msaada-welcome-title">Welcome back to Msaada Desk</h3>
        <p className="msaada-welcome-subtitle">
          Enter your credentials to access your account
        </p>

        <form className="msaada-login-form" onSubmit={handleLogin}>
          <label>
            Select Role *
            <select value={role} onChange={(e) => setRole(e.target.value)} required>
              <option value="Admin">Admin</option>
              <option value="User">User</option>
              <option value="Technician">Technician</option>
            </select>
          </label>

          <label>
            Payroll Number *
            <input
              type="text"
              value={payroll}
              onChange={(e) => setPayroll(e.target.value)}
              placeholder="Enter your payroll number"
              required
            />
          </label>

          <label>
            Password *
            <div className="msaada-password-field">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
              />
              <button
                type="button"
                className="msaada-show-password"
                onClick={togglePassword}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </label>

          <div className="msaada-form-options">
            <label className="msaada-remember-me">
              <input type="checkbox" /> Remember me
            </label>
            <a href="#" className="msaada-forgot-link">
              FORGET PASSWORD
            </a>
          </div>

          <button type="submit" className="msaada-login-btn">
            🔒 LOGIN
          </button>

          <p className="msaada-signup-text">
            Don’t have an account?{" "}
            <a href="#" onClick={() => navigate("/signup")}>
              Sign up
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
