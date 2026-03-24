package com.isp.automation.repository;

import com.isp.automation.domain.entity.Complaint;
import com.isp.automation.domain.enums.ComplaintStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, Long> {
    List<Complaint> findByCustomerId(Long customerId);
    List<Complaint> findByStatus(ComplaintStatus status);
}
