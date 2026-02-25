package com.example.loan_demo.loan.service;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

import com.example.loan_demo.loan.repository.EmiTransactionRepository;
import com.example.loan_demo.loan.dto.MonthlyRevenueDTO;

@Service
public class AnalyticsService {

    @Autowired
    private EmiTransactionRepository transactionRepository;
    public List<MonthlyRevenueDTO> getMonthlyRevenue() {

        List<Object[]> results = transactionRepository.getMonthlyRevenueRaw();

        return results.stream()
                .map(row -> new MonthlyRevenueDTO(
                        (String) row[0],
                        ((Number) row[1]).doubleValue()
                ))
                .toList();
    }
}