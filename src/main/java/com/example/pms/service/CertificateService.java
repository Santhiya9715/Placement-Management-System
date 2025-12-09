package com.example.pms.service;

import com.example.pms.entity.Certificate;
import java.util.List;

public interface CertificateService {
	  Certificate saveCertificate(Certificate certificate);
	    Certificate getCertificateById(Long id);
	    List<Certificate> getAllCertificates();
	    Certificate updateCertificate(Long id, Certificate certificate);
	    void deleteCertificate(Long id);
}
	   
	


