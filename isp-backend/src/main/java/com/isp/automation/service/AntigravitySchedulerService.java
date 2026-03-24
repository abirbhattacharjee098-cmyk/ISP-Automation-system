package com.isp.automation.service;

import com.isp.automation.domain.entity.Customer;
import com.isp.automation.domain.enums.BillStatus;
import com.isp.automation.domain.enums.CustomerStatus;
import com.isp.automation.event.BillingEvent;
import com.isp.automation.event.CustomerStatusEvent;
import com.isp.automation.repository.BillRepository;
import com.isp.automation.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class AntigravitySchedulerService {

    private final CustomerRepository customerRepository;
    private final BillRepository billRepository;
    private final ApplicationEventPublisher eventPublisher;

    /**
     * Antigravity Action 1: Automatic Monthly Billing
     * Runs every day at 1:00 AM.
     * Simulated to run every 1 minute for local testing if we change cron.
     */
    @Scheduled(cron = "0 0 1 * * ?") 
    // @Scheduled(fixedRate = 60000) // For simulation testing
    public void generateMonthlyBills() {
        log.info("[ANTIGRAVITY] Starting automatic billing process...");
        List<Customer> activeCustomers = customerRepository.findByStatus(CustomerStatus.ACTIVE);
        
        LocalDate today = LocalDate.now();
        for (Customer customer : activeCustomers) {
            if (customer.getNextBillingDate() != null && !customer.getNextBillingDate().isAfter(today)) {
                log.info("[ANTIGRAVITY] Publishing billing event for customer: {}", customer.getId());
                eventPublisher.publishEvent(new BillingEvent(this, customer.getId(), customer.getPlan().getPrice()));
                
                // Update next billing date
                customer.setNextBillingDate(today.plusDays(30)); // Monthly cycle
                customerRepository.save(customer);
            }
        }
    }

    /**
     * Antigravity Action 2: Auto-Deactivate users with overdue unpaid bills.
     * Runs every day at 2:00 AM.
     */
    @Scheduled(cron = "0 0 2 * * ?")
    // @Scheduled(fixedRate = 120000) // For simulation testing
    public void enforceSuspensions() {
        log.info("[ANTIGRAVITY] Starting unpaid bill scan for suspensions...");
        List<Customer> activeCustomers = customerRepository.findByStatus(CustomerStatus.ACTIVE);
        LocalDate today = LocalDate.now();

        for (Customer customer : activeCustomers) {
            boolean hasOverdue = billRepository.findByCustomerId(customer.getId())
                    .stream()
                    .anyMatch(bill -> bill.getStatus() == BillStatus.UNPAID && bill.getDueDate().isBefore(today));
            
            if (hasOverdue) {
                log.info("[ANTIGRAVITY] Publishing suspension event for customer: {}", customer.getId());
                eventPublisher.publishEvent(new CustomerStatusEvent(this, customer.getId(), CustomerStatus.SUSPENDED));
            }
        }
    }
}
