package com.example.loan_demo.loan.repository;

import com.example.loan_demo.loan.entity.EmiTransaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

@Repository
public interface EmiTransactionRepository extends JpaRepository<EmiTransaction, Long> {

    // 🔥 USER pagination
    Page<EmiTransaction> findByUserId(Long userId, Pageable pageable);

    // 🔥 Monthly Revenue Analytics (Admin)
    @Query(value = """
        SELECT DATE_FORMAT(t.transaction_date, '%Y-%m') AS month,
               SUM(t.amount_paid + t.penalty_paid) AS totalAmount
        FROM emi_transaction t
        GROUP BY DATE_FORMAT(t.transaction_date, '%Y-%m')
        ORDER BY DATE_FORMAT(t.transaction_date, '%Y-%m')
        """, nativeQuery = true)
    List<Object[]> getMonthlyRevenueRaw();
}