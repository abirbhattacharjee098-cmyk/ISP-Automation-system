package com.isp.automation.event;

import org.springframework.context.ApplicationEvent;

public class BillingEvent extends ApplicationEvent {
    private final Long customerId;
    private final Double amount;

    public BillingEvent(Object source, Long customerId, Double amount) {
        super(source);
        this.customerId = customerId;
        this.amount = amount;
    }

    public Long getCustomerId() {
        return customerId;
    }

    public Double getAmount() {
        return amount;
    }
}
