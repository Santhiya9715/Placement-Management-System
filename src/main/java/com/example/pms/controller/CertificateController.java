package com.example.pms.controller;

import com.example.pms.entity.Certificate;
import com.example.pms.service.CertificateService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/api/certificates")
@CrossOrigin("*")

public class CertificateController {
	 @Autowired
	    private CertificateService service;

	    @PostMapping
	    public Certificate add(@RequestBody Certificate certificate) {
	        return service.saveCertificate(certificate);
	    }

	    @GetMapping("/{id}")
	    public Certificate get(@PathVariable Long id) {
	        return service.getCertificateById(id);
	    }

	    @GetMapping
	    public List<Certificate> getAll() {
	        return service.getAllCertificates();
	    }

	    @PutMapping("/{id}")
	    public Certificate update(@PathVariable Long id, @RequestBody Certificate certificate) {
	        return service.updateCertificate(id, certificate);
	    }

	    @DeleteMapping("/{id}")
	    public String delete(@PathVariable Long id) {
	        service.deleteCertificate(id);
	        return "Certificatr Deleted";
	    }
}
