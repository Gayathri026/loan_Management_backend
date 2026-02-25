package com.example.loan_demo.loan.controller;

import com.example.loan_demo.loan.entity.EmiSchedule;
import com.example.loan_demo.loan.entity.EmiTransaction;
import com.example.loan_demo.service.EmiPaymentService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/emi")
public class EmiPaymentController {

    @Autowired
    private EmiPaymentService paymentService;

    // ✅ Pay EMI
    @PostMapping("/pay/{id}")
    public EmiTransaction payEmi(
            @PathVariable Long id,
            @RequestParam String paymentMode) {

        return paymentService.payEmi(id, paymentMode);
    }

    // ✅ Get Overdue EMIs
    @GetMapping("/overdue")
    public List<EmiSchedule> getOverdueEmis() {
        return paymentService.getOverdueEmis();
    }
}