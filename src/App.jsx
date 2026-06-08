import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

/* AUTH PAGES */
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/SignupPage";

/* ADMIN PAGES */
import AdminDashboard from "./pages/Admin/TicketDashboard";
import AdminTickets from "./pages/Admin/MyTicket";
import AdminNewTicket from "./pages/Admin/AdminTicket";
import AdminReports from "./pages/Admin/Report";
import AdminUsers from "./pages/Admin/UserManagement";
import AdminRegisterUser from "./pages/Admin/UserRegistration";
import AdminSuccessful from "./pages/Admin/Successful";
import AdminEscalation from "./pages/Admin/Escalation";

/* TECH PAGES */
import TechDashboard from "./pages/Tech/TicketDashboard";
import TechTickets from "./pages/Tech/TechHistory";
import TechEscalation from "./pages/Tech/Escalation";
import TechSubmit from "./pages/Tech/SubmitForm";
import TechSuccess from "./pages/Tech/Successful";

/* USER PAGES */
import UserDashboard from "./pages/User/Dashboard";
import AboutPage from "./pages/User/aboutus";
import UserSubmitForm from "./pages/User/SubmitForm";
import UserTicketHistory from "./pages/User/TicketHistory";
import UserSuccess from "./pages/User/Successful";
// import UserUnsuccessful from "./pages/User/Unsuccessful"; // Uncomment when file exists

export default function App() {
  return (
    <Router>
      <Routes>
        {/* AUTH ROUTES */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* ADMIN ROUTES */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/tickets" element={<AdminTickets />} />
        <Route path="/admin/new-ticket" element={<AdminNewTicket />} />
        <Route path="/admin/reports" element={<AdminReports />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/register-user" element={<AdminRegisterUser />} />
        <Route path="/admin/success" element={<AdminSuccessful />} />
        <Route path="/admin/escalation" element={<AdminEscalation />} />

        {/* TECH ROUTES */}
        <Route path="/tech/dashboard" element={<TechDashboard />} />
        <Route path="/tech/tickets" element={<TechTickets />} />
        <Route path="/tech/escalation" element={<TechEscalation />} />
        <Route path="/tech/submit-ticket" element={<TechSubmit />} />
        <Route path="/tech/success" element={<TechSuccess />} />

        {/* USER ROUTES */}
        <Route path="/user/dashboard" element={<UserDashboard />} />
        <Route path="/user/about" element={<AboutPage />} />
        <Route path="/user/submitform" element={<UserSubmitForm />} />
        <Route path="/user/tickets" element={<UserTicketHistory />} />
        <Route path="/user/success" element={<UserSuccess />} />
        {/* <Route path="/user/unsuccessful" element={<UserUnsuccessful />} /> */}
      </Routes>
    </Router>
  );
}
