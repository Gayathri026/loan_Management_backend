package com.example.loan_demo.loan.controller;

import com.example.loan_demo.loan.entity.EmiTransaction;
import com.example.loan_demo.loan.service.TransactionService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/user")
public class TransactionController {

    @Autowired
    private TransactionService transactionService;

    // 🔥 USER - View own transactions with pagination
    @GetMapping("/transactions")
    public Page<EmiTransaction> getUserTransactions(
            @RequestParam int page,
            @RequestParam int size,
            Authentication authentication
    ) {

        String email = authentication.getName();

        return transactionService.getUserTransactions(email, page, size);
    }
}