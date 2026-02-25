package com.example.loan_demo.loan.controller;
import com.example.loan_demo.loan.entity.Loan;
import com.example.loan_demo.security.JwtUtil;
import com.example.loan_demo.loan.service.LoanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import com.example.loan_demo.loan.entity.EmiSchedule;
import com.example.loan_demo.loan.repository.EmiScheduleRepository;
import java.util.List;
@RestController
@RequestMapping("/loans")
public class LoanController {
    @Autowired
    private LoanService loanService;
    @Autowired
    private EmiScheduleRepository emiScheduleRepository;

    @Autowired
    private JwtUtil jwtUtil;
    // Apply Loan
    @PostMapping("/apply")
    public Loan applyLoan(@RequestBody Loan loan, HttpServletRequest request){
        String token = request.getHeader("Authorization").substring(7);
        String email = jwtUtil.extractUsername(token);
        return loanService.applyLoan(loan, email);
    }
    // Admin Approve Loan
    @PutMapping("/approve/{loanId}")
    public Loan approveLoan(@PathVariable Long loanId,
                            HttpServletRequest request){

        String token = request.getHeader("Authorization").substring(7);

        String role = jwtUtil.extractRole(token);

        if(!role.equals("ADMIN")){
            throw new RuntimeException("Access Denied — Admin Only");
        }

        return loanService.approveLoan(loanId);
    }
    // Admin Reject Loan
    @PutMapping("/reject/{loanId}")
    public Loan rejectLoan(@PathVariable Long loanId,
                           HttpServletRequest request){

        String token = request.getHeader("Authorization").substring(7);

        String role = jwtUtil.extractRole(token);

        if(!role.equals("ADMIN")){
            throw new RuntimeException("Access Denied — Admin Only");
        }

        return loanService.rejectLoan(loanId);
    }
    // My Loans
    @GetMapping("/my")
    public List<Loan> getMyLoans(HttpServletRequest request){
        String token = request.getHeader("Authorization").substring(7);
        String email = jwtUtil.extractUsername(token);
        return loanService.getLoansByCustomer(email);
    }
    @GetMapping("/emi/{loanId}")
    public List<EmiSchedule> getEmiSchedule(@PathVariable Long loanId){
        return emiScheduleRepository.findByLoanId(loanId);
    }

    // Admin Only
    @GetMapping("/all")
    public List<Loan> getAllLoans(HttpServletRequest request){

        String token = request.getHeader("Authorization").substring(7);
        String role = jwtUtil.extractRole(token);

        if(!role.equals("ADMIN")){
            throw new RuntimeException("Access Denied");
        }

        return loanService.getAllLoans();
    }
}
