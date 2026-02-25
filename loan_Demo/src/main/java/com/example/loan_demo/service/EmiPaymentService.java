package com.example.loan_demo.service;

import com.example.loan_demo.loan.entity.*;
import com.example.loan_demo.loan.repository.*;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Slf4j
@Service
public class EmiPaymentService {

    @Autowired
    private EmiScheduleRepository emiRepository;

    @Autowired
    private LoanRepository loanRepository;

    @Autowired
    private EmiTransactionRepository transactionRepository;

    @Autowired
    private EmailService emailService;

    @Transactional
    public EmiTransaction payEmi(Long scheduleId, String paymentMode){

        log.info("EMI payment initiated for scheduleId: {}", scheduleId);

        EmiSchedule emi = emiRepository.findById(scheduleId)
                .orElseThrow(() -> new RuntimeException("EMI not found"));

        if("PAID".equalsIgnoreCase(emi.getPaymentStatus())){
            throw new RuntimeException("EMI already paid");
        }

        Loan loan = loanRepository.findById(emi.getLoanId())
                .orElseThrow(() -> new RuntimeException("Loan not found"));

        double totalAmount = emi.getEmiAmount() + emi.getPenaltyAmount();

        EmiTransaction transaction = new EmiTransaction();
        transaction.setEmiScheduleId(scheduleId);
        transaction.setLoanId(loan.getId());
        transaction.setUserId(loan.getUser().getId());
        transaction.setAmountPaid(emi.getEmiAmount());
        transaction.setPenaltyPaid(emi.getPenaltyAmount());
        transaction.setPaymentMode(paymentMode.toUpperCase());
        transaction.setTransactionDate(LocalDateTime.now());

        // 🔥 Simulate payment gateway
        transaction.setTransactionStatus(TransactionStatus.PENDING);

        if(Math.random() > 0.2){
            transaction.setTransactionStatus(TransactionStatus.SUCCESS);
        } else {
            transaction.setTransactionStatus(TransactionStatus.FAILED);
        }

        transactionRepository.save(transaction);

        // 🔥 Only if SUCCESS → update EMI
        if(transaction.getTransactionStatus() == TransactionStatus.SUCCESS){

            emi.setPaymentStatus("PAID");
            emi.setPaymentDate(LocalDate.now());
            emi.setPenaltyAmount(0);
            emi.setOverdue(false);
            emiRepository.save(emi);

            log.info("EMI payment SUCCESS for loanId: {}, userId: {}",
                    loan.getId(), loan.getUser().getId());

            // 🔥 Loan Closure Check
            boolean allPaid = emiRepository
                    .findByLoanIdAndPaymentStatusNot(loan.getId(), "PAID")
                    .isEmpty();

            if(allPaid){
                loan.setStatus("CLOSED");
                loanRepository.save(loan);
                log.info("Loan CLOSED for loanId: {}", loan.getId());
            }

            emailService.sendPaymentSuccessMail(
                    loan.getUser().getEmail(),
                    totalAmount
            );

        } else {
            log.error("EMI payment FAILED for scheduleId: {}", scheduleId);
        }

        return transaction;
    }

    public List<EmiSchedule> getOverdueEmis(){
        return emiRepository.findByOverdueTrue();
    }
}