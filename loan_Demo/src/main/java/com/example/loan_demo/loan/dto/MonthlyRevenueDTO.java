package com.example.loan_demo.loan.dto;

public class MonthlyRevenueDTO {

    private String month;
    private Double totalAmount;

    public MonthlyRevenueDTO(String month, Double totalAmount) {
        this.month = month;
        this.totalAmount = totalAmount;
    }

    public String getMonth() {
        return month;
    }

    public Double getTotalAmount() {
        return totalAmount;
    }
}