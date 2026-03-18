import React, { useEffect, useState } from "react";
import "./HREssPortal.css";
import {
  FaUserCircle,
  FaSearch,
  FaClock,
  FaCalendarCheck,
  FaWallet,
  FaFileAlt,
  FaTasks,
  FaBullhorn,
  FaUmbrellaBeach,
  FaDownload,
} from "react-icons/fa";

const HREssPortal = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    setData({
      name: "Divya",
      id: "HR001",
      role: "HR Manager",

      // 🔥 HR LEVEL DATA
      attendance: "98 Employees Present",
      leaves: "14 Pending Requests",
      salary: "₹12,45,000",
      finance: "Processed",

      tasks: [{ title: "Approve Leave Requests", priority: "High" }],
      holidays: [{ name: "Holi", date: "March 14" }],
      updates: [
        {
          title: "Payroll Processed",
          desc: "Salary credited for all employees",
        },
      ],
    });
  }, []);

  if (!data) return <div>Loading...</div>;

  return (
    <div className="ess-container">
      {/* PAGE TITLE */}
      <h1>ESS Portal</h1>

      {/* ================= HEADER ================= */}
      <div className="ess-header">
        <div className="ess-user">
          <FaUserCircle className="ess-avatar" />
          <div>
            <h2>Hello, {data.name}</h2>
            <p>
              {data.role} • ID: {data.id}
            </p>
          </div>
        </div>

        <div className="ess-actions">
          {/* SEARCH */}
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input type="text" placeholder="Search Employee..." />
          </div>

          {/* BUTTONS */}
          <button className="btn-primary">Search</button>
          <button className="btn-primary">Add Employee</button>
          <button className="btn-primary">Run Payroll</button>
        </div>
      </div>

      {/* ================= STATS ================= */}
      <div className="ess-stats">
        <div className="stat-card">
          <div className="stat-header">
            <span>Employee Attendance</span>
            <FaClock />
          </div>
          <h3>{data.attendance}</h3>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span>Pending Leaves</span>
            <FaCalendarCheck />
          </div>
          <h3>{data.leaves}</h3>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span>Total Payroll</span>
            <FaWallet />
          </div>
          <h3>{data.salary}</h3>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span>Finance Status</span>
            <FaFileAlt />
          </div>
          <h3>{data.finance}</h3>
        </div>
      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="ess-main">
        {/* TASKS */}
        <div className="ess-section">
          <h4>
            <FaTasks /> HR Tasks
          </h4>

          {data.tasks.map((t, i) => (
            <div key={i} className="task-item">
              <span>{t.title}</span>
              <span className="priority">{t.priority}</span>
            </div>
          ))}
        </div>

        {/* UPDATES */}
        <div className="ess-section">
          <h4>
            <FaBullhorn /> Recent Updates
          </h4>

          {data.updates.map((u, i) => (
            <div key={i} className="update-item">
              <h5>{u.title}</h5>
              <p>{u.desc}</p>
            </div>
          ))}
        </div>

        {/* HOLIDAYS */}
        <div className="ess-section">
          <h4>
            <FaUmbrellaBeach /> Upcoming Holidays
          </h4>

          {data.holidays.map((h, i) => (
            <div key={i} className="holiday-item">
              <span>{h.name}</span>
              <span>{h.date}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ================= DOCUMENTS ================= */}
      <div className="ess-documents">
        <h3>
          <FaFileAlt /> HR Documents
        </h3>

        <div className="doc-grid">
          <DocBtn label="Employee Reports" />
          <DocBtn label="Payroll Reports" />
          <DocBtn label="Attendance Logs" />
          <DocBtn label="HR Policies" />
        </div>
      </div>
    </div>
  );
};

/* ================= DOC BUTTON ================= */

const DocBtn = ({ label }) => (
  <button className="doc-btn">
    <span>{label}</span>
    <FaDownload />
  </button>
);

export default HREssPortal;
