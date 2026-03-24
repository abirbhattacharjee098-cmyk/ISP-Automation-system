package com.isp.automation.repository;

import com.isp.automation.domain.entity.Bill;
import com.isp.automation.domain.enums.BillStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BillRepository extends JpaRepository<Bill, Long> {
    List<Bill> findByCustomerId(Long customerId);
    List<Bill> findByStatus(BillStatus status);
}
