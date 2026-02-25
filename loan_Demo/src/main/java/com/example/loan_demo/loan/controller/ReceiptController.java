package com.example.loan_demo.loan.controller;

import com.example.loan_demo.loan.service.PdfService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/user")
public class ReceiptController {

    @Autowired
    private PdfService pdfService;

    @GetMapping("/receipt/{transactionId}")
    public ResponseEntity<byte[]> downloadReceipt(
            @PathVariable Long transactionId) {

        byte[] pdf = pdfService.generateReceipt(transactionId);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=EMI_Receipt_" + transactionId + ".pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }
}