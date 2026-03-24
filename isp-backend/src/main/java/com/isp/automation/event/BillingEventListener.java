package com.isp.automation.event;

import com.isp.automation.domain.entity.Bill;
import com.isp.automation.domain.entity.Customer;
import com.isp.automation.domain.enums.BillStatus;
import com.isp.automation.repository.BillRepository;
import com.isp.automation.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;
import java.time.LocalDate;

@Slf4j
@Component
@RequiredArgsConstructor
public class BillingEventListener {

    private final BillRepository billRepository;
    private final CustomerRepository customerRepository;

    @Async
    @EventListener
    public void handleBillingEvent(BillingEvent event) {
        log.info("Received billing event for customer {}. Amount: {}", event.getCustomerId(), event.getAmount());
        Customer customer = customerRepository.findById(event.getCustomerId()).orElse(null);
        if (customer != null) {
            Bill bill = Bill.builder()
                    .customer(customer)
                    .amount(event.getAmount())
                    .generatedDate(LocalDate.now())
                    .dueDate(LocalDate.now().plusDays(10))
                    .status(BillStatus.UNPAID)
                    .build();
            billRepository.save(bill);
            log.info("Generated new bill for customer {}", event.getCustomerId());
        }
    }
}
