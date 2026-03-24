package com.isp.automation.controller;

import com.isp.automation.domain.entity.Customer;
import com.isp.automation.service.CustomerService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customers")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class CustomerController {

    private final CustomerService customerService;

    @GetMapping
    public ResponseEntity<List<Customer>> getAllCustomers() {
        return ResponseEntity.ok(customerService.getAllCustomers());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Customer> getCustomerById(@PathVariable Long id) {
        return ResponseEntity.ok(customerService.getCustomerById(id));
    }

    @PostMapping("/plan/{planId}")
    public ResponseEntity<Customer> createCustomer(@RequestBody Customer customer, @PathVariable Long planId) {
        return ResponseEntity.ok(customerService.createCustomer(customer, planId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Customer> updateCustomer(@PathVariable Long id, @RequestBody Customer details) {
        return ResponseEntity.ok(customerService.updateCustomer(id, details));
    }

    @PutMapping("/{customerId}/plan/{planId}")
    public ResponseEntity<Customer> assignPlan(@PathVariable Long customerId, @PathVariable Long planId) {
        return ResponseEntity.ok(customerService.assignPlan(customerId, planId));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCustomer(@PathVariable Long id) {
        customerService.deleteCustomer(id);
        return ResponseEntity.noContent().build();
    }
}
