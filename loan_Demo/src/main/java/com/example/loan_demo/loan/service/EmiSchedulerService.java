package com.example.loan_demo.loan.service;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;

import java.time.LocalDate;
import java.util.List;

import com.example.loan_demo.loan.repository.EmiScheduleRepository;  // adjust if needed
import com.example.loan_demo.loan.entity.EmiSchedule;                // adjust if needed

@Service
public class EmiSchedulerService {

    @Autowired
    private EmiScheduleRepository emiScheduleRepository;

    // Runs daily at 1:00 AM
    @Scheduled(cron = "0 0 1 * * ?")
    public void checkOverdueEmis() {

        List<EmiSchedule> emis = emiScheduleRepository.findAll();

        for (EmiSchedule emi : emis) {

            if ("PENDING".equals(emi.getPaymentStatus())
                    && LocalDate.now().isAfter(emi.getDueDate())) {

                emi.setOverdue(true);

                // ⭐ 2% penalty
                double penalty = emi.getEmiAmount() * 0.02;
                emi.setPenaltyAmount(penalty);

                emiScheduleRepository.save(emi);
            }
        }

        System.out.println("Overdue EMI Check Completed");
    }
}
