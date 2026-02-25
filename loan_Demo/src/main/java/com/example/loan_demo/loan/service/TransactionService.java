package com.example.loan_demo.loan.service;

import com.example.loan_demo.loan.entity.EmiTransaction;
import com.example.loan_demo.loan.repository.EmiTransactionRepository;
import com.example.loan_demo.loan.repository.LoanRepository;
import com.example.loan_demo.entity.User;
import com.example.loan_demo.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

@Service
public class TransactionService {

    @Autowired
    private EmiTransactionRepository transactionRepository;

    @Autowired
    private UserRepository userRepository;

    // 🔥 Get transactions of logged-in user
    public Page<EmiTransaction> getUserTransactions(String email, int page, int size){

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Pageable pageable = PageRequest.of(
                page,
                size,
                Sort.by("transactionDate").descending()
        );

        return transactionRepository.findByUserId(user.getId(), pageable);
    }
}