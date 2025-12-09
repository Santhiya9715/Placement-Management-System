import React from "react";
import "../styles.css";

export default function CertificateList({ certificates, deleteCertificate }) {
  return (
    <div className="table-card">
      <h2 className="table-title">Certificates List</h2>

      <table className="styled-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Student Name</th>
            <th>Course</th>
            <th>Issue Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {(certificates || []).map((cert, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{cert.studentName}</td>
              <td>{cert.courseName}</td>
              <td>{cert.issueDate}</td>
              <td>
                <button className="edit-btn">Edit</button>
                <button
                        className="delete-btn"
                  onClick={() => deleteCertificate(index)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
