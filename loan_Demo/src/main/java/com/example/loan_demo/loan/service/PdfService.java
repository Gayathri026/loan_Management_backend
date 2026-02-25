package com.example.loan_demo.loan.service;

import com.example.loan_demo.loan.entity.EmiTransaction;
import com.example.loan_demo.loan.repository.EmiTransactionRepository;
import com.itextpdf.kernel.pdf.*;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Paragraph;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;

@Service
public class PdfService {

    @Autowired
    private EmiTransactionRepository transactionRepository;

    public byte[] generateReceipt(Long transactionId) {

        EmiTransaction txn = transactionRepository.findById(transactionId)
                .orElseThrow(() -> new RuntimeException("Transaction not found"));

        ByteArrayOutputStream out = new ByteArrayOutputStream();

        PdfWriter writer = new PdfWriter(out);
        PdfDocument pdfDoc = new PdfDocument(writer);
        Document document = new Document(pdfDoc);

        document.add(new Paragraph("===== EMI PAYMENT RECEIPT ====="));
        document.add(new Paragraph("Transaction ID: " + txn.getId()));
        document.add(new Paragraph("Loan ID: " + txn.getLoanId()));
        document.add(new Paragraph("User ID: " + txn.getUserId()));
        document.add(new Paragraph("Amount Paid: ₹" + txn.getAmountPaid()));
        document.add(new Paragraph("Penalty Paid: ₹" + txn.getPenaltyPaid()));
        document.add(new Paragraph("Payment Mode: " + txn.getPaymentMode()));
        document.add(new Paragraph("Status: " + txn.getTransactionStatus()));
        document.add(new Paragraph("Date: " + txn.getTransactionDate()));

        document.close();

        return out.toByteArray();
    }
}