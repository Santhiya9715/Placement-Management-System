import React, { useState } from "react";
import CertificateForm from "./Components/CertificateForm";
import CertificateList from "./Components/CertificateList";
import "./styles.css";

function App() {
  const [certificates, setCertificates] = useState([]);

  // Add new certificate
 const addCertificate = (newCert) => {
    setCertificates([...certificates, newCert]);
  };

  // Delete certificate
  const deleteCertificate = (index) => {
    const updated = certificates.filter((_, i) => i !== index);
    setCertificates(updated);
  };

  return (
    <div className="container">
      <h1 className="title">Placement Management System - Certificate Module</h1>

      <div className="card">
        <CertificateForm addCertificate={addCertificate} />
      </div>

      <div className="card">
        <CertificateList 
          certificates={certificates} 
          deleteCertificate={deleteCertificate} 
        />
      </div>
    </div>
  );
}

export default App;





