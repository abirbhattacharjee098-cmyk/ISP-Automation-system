package com.isp.automation.event;

import com.isp.automation.domain.enums.CustomerStatus;
import org.springframework.context.ApplicationEvent;

public class CustomerStatusEvent extends ApplicationEvent {
    private final Long customerId;
    private final CustomerStatus newStatus;

    public CustomerStatusEvent(Object source, Long customerId, CustomerStatus newStatus) {
        super(source);
        this.customerId = customerId;
        this.newStatus = newStatus;
    }

    public Long getCustomerId() {
        return customerId;
    }

    public CustomerStatus getNewStatus() {
        return newStatus;
    }
}
