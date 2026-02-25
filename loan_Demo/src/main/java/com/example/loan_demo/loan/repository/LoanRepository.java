package com.example.loan_demo.loan.repository;

import com.example.loan_demo.loan.entity.Loan;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LoanRepository extends JpaRepository<Loan, Long> {
    long countByStatus(String status);
    List<Loan> findByUserEmail(String email);
}
