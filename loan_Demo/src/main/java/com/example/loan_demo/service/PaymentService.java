package com.example.loan_demo.service;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

import com.example.loan_demo.loan.entity.EmiSchedule;          // adjust if needed
import com.example.loan_demo.loan.repository.EmiScheduleRepository;  // adjust if needed

@Service
public class PaymentService {

    @Autowired
    private EmiScheduleRepository emiScheduleRepository;

    public List<EmiSchedule> getOverdueEmis(){
        return emiScheduleRepository.findByOverdueTrue();
    }
}