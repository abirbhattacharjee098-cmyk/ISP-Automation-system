package com.isp.automation.event;

import com.isp.automation.domain.entity.Customer;
import com.isp.automation.domain.enums.CustomerStatus;
import com.isp.automation.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class CustomerStatusEventListener {

    private final CustomerRepository customerRepository;

    @Async
    @EventListener
    public void handleCustomerStatusEvent(CustomerStatusEvent event) {
        log.info("Received event to change customer {} status to {}", event.getCustomerId(), event.getNewStatus());
        Customer customer = customerRepository.findById(event.getCustomerId()).orElse(null);
        if (customer != null && customer.getStatus() != event.getNewStatus()) {
            customer.setStatus(event.getNewStatus());
            customerRepository.save(customer);
            log.info("Successfully updated customer {} status to {}. Simulated notification sent.", event.getCustomerId(), event.getNewStatus());
        }
    }
}
