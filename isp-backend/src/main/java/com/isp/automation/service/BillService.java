package com.isp.automation.service;

import com.isp.automation.domain.entity.Bill;
import com.isp.automation.domain.enums.BillStatus;
import com.isp.automation.domain.enums.CustomerStatus;
import com.isp.automation.event.CustomerStatusEvent;
import com.isp.automation.exception.ResourceNotFoundException;
import com.isp.automation.repository.BillRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;

import com.isp.automation.domain.entity.Customer;
import com.isp.automation.repository.CustomerRepository;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BillService {
    
    private final BillRepository billRepository;
    private final CustomerRepository customerRepository;
    private final ApplicationEventPublisher eventPublisher;

    public List<Bill> getAllBills() {
        return billRepository.findAll();
    }
    
    public List<Bill> getBillsByCustomer(Long customerId) {
        return billRepository.findByCustomerId(customerId);
    }

    public Bill payBill(Long billId) {
        Bill bill = billRepository.findById(billId)
            .orElseThrow(() -> new ResourceNotFoundException("Bill not found: " + billId));
            
        bill.setStatus(BillStatus.PAID);
        bill = billRepository.save(bill);
        
        // Auto-activation after payment (Antigravity Behavior)
        if (bill.getCustomer().getStatus() == CustomerStatus.SUSPENDED) {
            boolean hasOtherUnpaid = billRepository.findByCustomerId(bill.getCustomer().getId())
                .stream()
                .anyMatch(b -> b.getStatus() == BillStatus.UNPAID);
                
            if (!hasOtherUnpaid) {
                eventPublisher.publishEvent(new CustomerStatusEvent(this, bill.getCustomer().getId(), CustomerStatus.ACTIVE));
            }
        }
        
        return bill;
    }

    public void forceGenerateAllBills() {
        List<Customer> customers = customerRepository.findAll();
        for (Customer c : customers) {
            if (c.getPlan() != null) {
                eventPublisher.publishEvent(new com.isp.automation.event.BillingEvent(this, c.getId(), c.getPlan().getPrice()));
            }
        }
    }
}
