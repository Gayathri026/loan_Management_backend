package com.example.loan_demo.loan.service;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

import com.example.loan_demo.loan.repository.LoanRepository;
import com.example.loan_demo.loan.repository.EmiScheduleRepository;
import com.example.loan_demo.loan.entity.EmiSchedule;
import com.example.loan_demo.loan.dto.DashboardResponse;

@Service
public class DashboardService {

    @Autowired
    private LoanRepository loanRepository;

    @Autowired
    private EmiScheduleRepository emiScheduleRepository;

    public DashboardResponse getDashboardData() {

        DashboardResponse response = new DashboardResponse();

        // Loan stats
        response.setTotalLoans(loanRepository.count());
        response.setActiveLoans(loanRepository.countByStatus("ACTIVE"));
        response.setClosedLoans(loanRepository.countByStatus("CLOSED"));

        // Overdue count
        response.setTotalOverdueEmis(
                emiScheduleRepository.countByOverdueTrue()
        );

        // Pending EMIs
        List<EmiSchedule> pendingEmis =
                emiScheduleRepository.findByPaymentStatus("PENDING");

        double totalPending = 0;
        for (EmiSchedule emi : pendingEmis) {
            totalPending += emi.getEmiAmount() + emi.getPenaltyAmount();
        }

        response.setTotalPendingAmount(totalPending);

        // Paid EMIs
        List<EmiSchedule> paidEmis =
                emiScheduleRepository.findByPaymentStatus("PAID");

        double totalCollected = 0;
        for (EmiSchedule emi : paidEmis) {
            totalCollected += emi.getEmiAmount();
        }

        response.setTotalCollectedAmount(totalCollected);

        return response;
    }
}