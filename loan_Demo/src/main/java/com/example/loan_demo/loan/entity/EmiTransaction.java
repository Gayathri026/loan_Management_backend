//package com.example.loan_demo.loan.entity;
//
//import jakarta.persistence.*;
//import java.time.LocalDateTime;
//
//@Entity
//@Table(name = "emi_transaction")
//public class EmiTransaction {
//
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
//
//    private Long emiScheduleId;
//    private Long loanId;
//    private Long userId;
//    private double amountPaid;
//    private double penaltyPaid;
//
//    private String paymentMode;
//    private String transactionStatus;
//
//    private LocalDateTime transactionDate;
//
//    // Getters & Setters
//
//    public Long getId() {
//        return id;
//    }
//
//    public Long getEmiScheduleId() {
//        return emiScheduleId;
//    }
//
//    public void setEmiScheduleId(Long emiScheduleId) {
//        this.emiScheduleId = emiScheduleId;
//    }
//
//    public double getAmountPaid() {
//        return amountPaid;
//    }
//
//    public void setAmountPaid(double amountPaid) {
//        this.amountPaid = amountPaid;
//    }
//
//    public double getPenaltyPaid() {
//        return penaltyPaid;
//    }
//
//    public void setPenaltyPaid(double penaltyPaid) {
//        this.penaltyPaid = penaltyPaid;
//    }
//
//    public String getPaymentMode() {
//        return paymentMode;
//    }
//
//    public void setPaymentMode(String paymentMode) {
//        this.paymentMode = paymentMode;
//    }
//
//    public String getTransactionStatus() {
//        return transactionStatus;
//    }
//    public Long getLoanId() { return loanId; }
//    public void setLoanId(Long loanId) { this.loanId = loanId; }
//
//    public Long getUserId() { return userId; }
//    public void setUserId(Long userId) { this.userId = userId; }
//
//
//    public void setTransactionStatus(String transactionStatus) {
//        this.transactionStatus = transactionStatus;
//    }
//
//    public LocalDateTime getTransactionDate() {
//        return transactionDate;
//    }
//
//    public void setTransactionDate(LocalDateTime transactionDate) {
//        this.transactionDate = transactionDate;
//    }
//}

package com.example.loan_demo.loan.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "emi_transaction")
public class EmiTransaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long emiScheduleId;
    private Long loanId;
    private Long userId;

    private Double amountPaid;
    private Double penaltyPaid;

    private String paymentMode;

    @Enumerated(EnumType.STRING)
    private TransactionStatus transactionStatus;

    private LocalDateTime transactionDate;

    // Getters & Setters
    public Long getId() { return id; }

    public Long getEmiScheduleId() { return emiScheduleId; }
    public void setEmiScheduleId(Long emiScheduleId) { this.emiScheduleId = emiScheduleId; }

    public Long getLoanId() { return loanId; }
    public void setLoanId(Long loanId) { this.loanId = loanId; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Double getAmountPaid() { return amountPaid; }
    public void setAmountPaid(Double amountPaid) { this.amountPaid = amountPaid; }

    public Double getPenaltyPaid() { return penaltyPaid; }
    public void setPenaltyPaid(Double penaltyPaid) { this.penaltyPaid = penaltyPaid; }

    public String getPaymentMode() { return paymentMode; }
    public void setPaymentMode(String paymentMode) { this.paymentMode = paymentMode; }

    public TransactionStatus getTransactionStatus() { return transactionStatus; }
    public void setTransactionStatus(TransactionStatus transactionStatus) { this.transactionStatus = transactionStatus; }

    public LocalDateTime getTransactionDate() { return transactionDate; }
    public void setTransactionDate(LocalDateTime transactionDate) { this.transactionDate = transactionDate; }
}