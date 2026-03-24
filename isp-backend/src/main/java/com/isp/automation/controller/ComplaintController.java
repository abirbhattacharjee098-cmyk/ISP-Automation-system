package com.isp.automation.controller;

import com.isp.automation.domain.entity.Complaint;
import com.isp.automation.service.ComplaintService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/complaints")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ComplaintController {

    private final ComplaintService complaintService;

    @GetMapping
    public ResponseEntity<List<Complaint>> getAllComplaints() {
        return ResponseEntity.ok(complaintService.getAllComplaints());
    }

    @PostMapping("/customer/{customerId}")
    public ResponseEntity<Complaint> registerComplaint(
            @PathVariable Long customerId, 
            @RequestBody String issue) {
        return ResponseEntity.ok(complaintService.registerComplaint(customerId, issue));
    }

    @PutMapping("/{id}/resolve")
    public ResponseEntity<Complaint> resolveComplaint(@PathVariable Long id) {
        return ResponseEntity.ok(complaintService.resolveComplaint(id));
    }
}
