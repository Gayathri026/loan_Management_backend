package com.example.loan_demo.loan.repository;

import com.example.loan_demo.loan.entity.EmiSchedule;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EmiScheduleRepository extends JpaRepository<EmiSchedule, Long> {
    long countByOverdueTrue();
    List<EmiSchedule> findByLoanIdAndPaymentStatusNot(Long loanId, String status);
    List<EmiSchedule> findByPaymentStatus(String status);
    List<EmiSchedule> findByLoanId(Long loanId);
    List<EmiSchedule> findByOverdueTrue();

}
