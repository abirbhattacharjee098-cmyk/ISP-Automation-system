package com.isp.automation.service;

import com.isp.automation.domain.entity.Complaint;
import com.isp.automation.domain.entity.Customer;
import com.isp.automation.domain.enums.ComplaintStatus;
import com.isp.automation.exception.ResourceNotFoundException;
import com.isp.automation.repository.ComplaintRepository;
import com.isp.automation.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ComplaintService {
    
    private final ComplaintRepository complaintRepository;
    private final CustomerRepository customerRepository;

    public Complaint registerComplaint(Long customerId, String issue) {
        Customer customer = customerRepository.findById(customerId)
            .orElseThrow(() -> new ResourceNotFoundException("Customer not found: " + customerId));
            
        Complaint complaint = Complaint.builder()
            .customer(customer)
            .issue(issue)
            .status(ComplaintStatus.OPEN)
            .raisedDate(LocalDate.now())
            .build();
            
        return complaintRepository.save(complaint);
    }

    public Complaint resolveComplaint(Long id) {
        Complaint complaint = complaintRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Complaint not found: " + id));
            
        complaint.setStatus(ComplaintStatus.RESOLVED);
        complaint.setResolvedDate(LocalDate.now());
        return complaintRepository.save(complaint);
    }

    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAll();
    }
}
