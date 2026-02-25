package com.example.loan_demo.loan.entity;
import com.example.loan_demo.entity.User;
import jakarta.persistence.*;
import java.time.LocalDateTime;
@Entity
@Table(name = "loans") // must match your DB
public class Loan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String loanType;
    private Double amount;
    private Integer tenureMonths;
    private Double interestRate;
    private String status;
    private LocalDateTime appliedDate;
    private Double emi;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    public Loan() {}

    // Getters and Setters

    public Long getId() { return id; }

    public String getLoanType() { return loanType; }
    public void setLoanType(String loanType) { this.loanType = loanType; }

    public Double getAmount() { return amount; }
    public void setAmount(Double amount) { this.amount = amount; }

    public Integer getTenureMonths() { return tenureMonths; }
    public void setTenureMonths(Integer tenureMonths) { this.tenureMonths = tenureMonths; }

    public Double getInterestRate() { return interestRate; }
    public void setInterestRate(Double interestRate) { this.interestRate = interestRate; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getAppliedDate() { return appliedDate; }
    public void setAppliedDate(LocalDateTime appliedDate) { this.appliedDate = appliedDate; }

    public Double getEmi() { return emi; }
    public void setEmi(Double emi) { this.emi = emi; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
}