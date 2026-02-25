package com.example.loan_demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;  // ⭐ ADD THIS

@SpringBootApplication
@EnableScheduling
public class LoanDemoApplication {

    public static void main(String[] args) {
        SpringApplication.run(LoanDemoApplication.class, args);
    }
}