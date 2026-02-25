package com.example.loan_demo.loan.controller;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;

import java.util.List;

import com.example.loan_demo.loan.service.AnalyticsService;
import com.example.loan_demo.loan.dto.MonthlyRevenueDTO;

@RestController
@RequestMapping("/admin")
public class AdminAnalyticsController {

    @Autowired
    private AnalyticsService analyticsService;

    @GetMapping("/monthly-revenue")
    @PreAuthorize("hasRole('ADMIN')")
    public List<MonthlyRevenueDTO> getMonthlyRevenue(){
        return analyticsService.getMonthlyRevenue();
    }
}