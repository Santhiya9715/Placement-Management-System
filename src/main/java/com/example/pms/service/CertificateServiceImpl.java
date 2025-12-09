package com.example.pms.service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.pms.entity.Certificate;
import com.example.pms.repository.CertificateRepository;

import java.util.List;

@Service

public  class CertificateServiceImpl implements CertificateService {
	@Autowired
    private CertificateRepository repo;

    @Override
    public Certificate saveCertificate(Certificate certificate) {
        return repo.save(certificate);
    }

    @Override
    public Certificate getCertificateById(Long id) {
        return repo.findById(id).orElse(null);
    }

    @Override
    public List<Certificate> getAllCertificates() {
        return repo.findAll();
    }

    @Override
    public Certificate updateCertificate(Long id, Certificate newData) {
        Certificate c = repo.findById(id).orElse(null);
        if(c != null){
            c.setStudentName(newData.getStudentName());
            c.setCourseName(newData.getCourseName());
            c.setIssueDate(newData.getIssueDate());
            return repo.save(c);
        }
        return null;
    }
    @Override
    public void deleteCertificate(Long id)
    {
    	repo.deleteById(id);
    }
 }






		
	

