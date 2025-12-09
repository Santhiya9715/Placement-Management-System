import React, { useState } from "react";
import "../styles.css";

export default function CertificateForm({ addCertificate }) {
  const [certificate, setCertificate] = useState({
    studentName: "",
    courseName: "",
    issueDate: "",
  });

  const handleChange = (e) => {
    setCertificate({ ...certificate, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addCertificate(certificate);
    setCertificate({ studentName: "", courseName: "", issueDate: "" });
  };

  return (
    <div className="form-card">
      <h2 className="form-title">Add Certificate</h2>
      <form onSubmit={handleSubmit} className="form-box">
        <input
          type="text"
          name="studentName"
          placeholder="Student Name"
          value={certificate.studentName}
          onChange={handleChange}
          className="input-field"
        />

        <input
          type="text"
          name="courseName"
          placeholder="Course Name"
          value={certificate.courseName}
          onChange={handleChange}
          className="input-field"
        />

        <input
          type="date"
          name="issueDate"
          value={certificate.issueDate}
          onChange={handleChange}
          className="input-field"
        />
     <button className="add-btn">Add Certificate</button>
      </form>
    </div>
  );
}
