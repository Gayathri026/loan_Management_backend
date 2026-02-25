package com.example.loan_demo.loan.service;
import com.example.loan_demo.loan.repository.LoanRepository;
import com.example.loan_demo.loan.entity.Loan;
import com.example.loan_demo.loan.entity.EmiSchedule;
import com.example.loan_demo.loan.repository.EmiScheduleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import jakarta.persistence.*;
import com.example.loan_demo.entity.User;
import com.example.loan_demo.repository.UserRepository;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
public class LoanService {
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private LoanRepository loanRepository;
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
    @Autowired
    private EmiScheduleRepository emiScheduleRepository;

    // =========================
    // APPLY LOAN
    // =========================
    public Loan applyLoan(Loan loans, String email){

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        loans.setUser(user);
//        loans.setCustomerEmail(email);
        loans.setStatus("PENDING");
        loans.setAppliedDate(LocalDateTime.now());

        // ✅ AUTO SET INTEREST RATE BASED ON LOAN TYPE
        switch (loans.getLoanType().toUpperCase()) {
            case "HOME":
                loans.setInterestRate(8.5);
                break;
            case "CAR":
                loans.setInterestRate(9.0);
                break;
            case "EDUCATION":
                loans.setInterestRate(7.5);
                break;
            case "PERSONAL":
                loans.setInterestRate(12.0);
                break;
            default:
                throw new RuntimeException("Invalid Loan Type");
        }

        double emi = calculateEMI(
                loans.getAmount(),
                loans.getInterestRate(),
                loans.getTenureMonths()
        );

        loans.setEmi(emi);

        return loanRepository.save(loans);
    }
    // =========================
    // APPROVE LOAN
    // =========================
    public Loan approveLoan(Long loanId){

        Loan loan = loanRepository.findById(loanId)
                .orElseThrow(() -> new RuntimeException("Loan Not Found"));

        loan.setStatus("APPROVED");
        log.info("Loan approved for loanId: {}", loanId);
        // Optional Demo Interest
        // loan.setInterestRate(10.0);

        double emi = calculateEMI(
                loan.getAmount(),
                loan.getInterestRate(),
                loan.getTenureMonths()
        );

        loan.setEmi(emi);

        Loan savedLoan = loanRepository.save(loan);

        // ⭐ IMPORTANT — Generate EMI Schedule
        generateEmiSchedule(savedLoan);

        return savedLoan;
    }

    // =========================
    // REJECT LOAN
    // =========================
    public Loan rejectLoan(Long loanId){

        Loan loan = loanRepository.findById(loanId)
                .orElseThrow(() -> new RuntimeException("Loan Not Found"));

        loan.setStatus("REJECTED");

        return loanRepository.save(loan);
    }

    // =========================
    // EMI CALCULATION
    // =========================
    public double calculateEMI(double amount, double annualInterest, int months){

        double monthlyInterest = annualInterest / (12 * 100);

        double emi = (amount * monthlyInterest *
                Math.pow(1 + monthlyInterest, months))
                / (Math.pow(1 + monthlyInterest, months) - 1);

        return emi;
    }

    // =========================
    // EMI SCHEDULE GENERATION
    // =========================
    public void generateEmiSchedule(Loan loan){

        double principal = loan.getAmount();
        double annualInterest = loan.getInterestRate();
        int months = loan.getTenureMonths();

        double monthlyRate = annualInterest / 12 / 100;
        double emi = loan.getEmi();

        double balance = principal;

        for(int i = 1; i <= months; i++){

            double interest = balance * monthlyRate;
            double principalPart = emi - interest;

            if(balance - principalPart < 0){
                principalPart = balance;
                emi = principalPart + interest;
                balance = 0;
            } else {
                balance = balance - principalPart;
            }

            EmiSchedule schedule = new EmiSchedule();
            schedule.setLoanId(loan.getId());
            schedule.setMonthNumber(i);
            schedule.setEmiAmount(emi);
            schedule.setPrincipalAmount(principalPart);
            schedule.setInterestAmount(interest);
            schedule.setBalanceAmount(balance);
            schedule.setDueDate(LocalDate.now().plusMonths(i));
            schedule.setPaymentStatus("PENDING");
            schedule.setPaymentDate(null);

            emiScheduleRepository.save(schedule);
            if(balance <= 0){
                break;
            }
        }
    }
    public List<EmiSchedule> getOverdueEmis(){
        return emiScheduleRepository.findByOverdueTrue();
    }

    // =========================
    // CUSTOMER LOANS
    // =========================
    public List<Loan> getLoansByCustomer(String email){
        return loanRepository.findByUserEmail(email);
    }

    // =========================
    // ADMIN - ALL LOANS
    // =========================
    public List<Loan> getAllLoans(){
        return loanRepository.findAll();
    }
}
