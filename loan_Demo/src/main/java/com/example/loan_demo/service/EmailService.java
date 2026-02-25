package com.example.loan_demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendPaymentSuccessMail(String to, double amount) {

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(to);
            message.setSubject("EMI Payment Successful - Loan Management System");
            message.setText(
                    "Dear Customer,\n\n" +
                            "Your EMI payment of ₹" + amount + " has been successfully processed.\n\n" +
                            "Thank you for banking with us.\n\n" +
                            "Regards,\nLoan Management Team"
            );

            mailSender.send(message);

        } catch (Exception e) {
            System.out.println("Email sending failed: " + e.getMessage());
        }
    }
}