package com.isp.automation.service;

import com.isp.automation.domain.entity.Customer;
import com.isp.automation.domain.entity.Plan;
import com.isp.automation.domain.enums.CustomerStatus;
import com.isp.automation.exception.ResourceNotFoundException;
import com.isp.automation.repository.CustomerRepository;
import com.isp.automation.repository.PlanRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CustomerService {
    
    private final CustomerRepository customerRepository;
    private final PlanRepository planRepository;

    public Customer createCustomer(Customer customer, Long planId) {
        Plan plan = planRepository.findById(planId)
            .orElseThrow(() -> new ResourceNotFoundException("Plan not found: " + planId));
            
        customer.setPlan(plan);
        customer.setJoinedDate(LocalDate.now());
        customer.setNextBillingDate(LocalDate.now().plusDays(plan.getValidityDays()));
        customer.setStatus(CustomerStatus.ACTIVE);
        
        return customerRepository.save(customer);
    }
    
    public Customer updateCustomer(Long id, Customer details) {
        Customer customer = customerRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Customer not found: " + id));
            
        customer.setName(details.getName());
        customer.setEmail(details.getEmail());
        customer.setPhone(details.getPhone());
        customer.setAddress(details.getAddress());
        customer.setStatus(details.getStatus());
        
        return customerRepository.save(customer);
    }

    public Customer assignPlan(Long customerId, Long planId) {
        Customer customer = customerRepository.findById(customerId)
            .orElseThrow(() -> new ResourceNotFoundException("Customer not found: " + customerId));
        Plan plan = planRepository.findById(planId)
            .orElseThrow(() -> new ResourceNotFoundException("Plan not found: " + planId));
            
        customer.setPlan(plan);
        customer.setNextBillingDate(LocalDate.now().plusDays(plan.getValidityDays()));
        return customerRepository.save(customer);
    }

    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    public Customer getCustomerById(Long id) {
        return customerRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Customer not found: " + id));
    }
    
    public void deleteCustomer(Long id) {
        customerRepository.deleteById(id);
    }
}
