package com.isp.automation.controller;

import com.isp.automation.domain.entity.Bill;
import com.isp.automation.service.BillService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bills")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class BillController {

    private final BillService billService;

    @GetMapping
    public ResponseEntity<List<Bill>> getAllBills() {
        return ResponseEntity.ok(billService.getAllBills());
    }

    @GetMapping("/customer/{customerId}")
    public ResponseEntity<List<Bill>> getBillsByCustomer(@PathVariable Long customerId) {
        return ResponseEntity.ok(billService.getBillsByCustomer(customerId));
    }

    @PostMapping("/{billId}/pay")
    public ResponseEntity<Bill> payBill(@PathVariable Long billId) {
        return ResponseEntity.ok(billService.payBill(billId));
    }

    @PostMapping("/generate")
    public ResponseEntity<String> forceGenerateBills() {
        billService.forceGenerateAllBills();
        return ResponseEntity.ok("Bills generated for all customers.");
    }
}
