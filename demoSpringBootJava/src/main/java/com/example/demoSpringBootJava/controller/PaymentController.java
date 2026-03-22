package com.example.demoSpringBootJava.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.view.RedirectView;

import com.example.demoSpringBootJava.dto.PaymentRequestDto;
import com.example.demoSpringBootJava.service.PaymentService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/payments")
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/create-vnpay-url")
    public ResponseEntity<?> createVNPayPaymentUrl(@RequestBody PaymentRequestDto request) {
        try {
            String paymentUrl = paymentService.createPaymentUrl(request);
            return ResponseEntity.ok(Map.of("paymentUrl", paymentUrl));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Lỗi tạo URL thanh toán: " + e.getMessage()));
        }
    }

    @GetMapping("/vnpay-return")
    public RedirectView vnpayReturn(@RequestParam Map<String, String> params) {
        try {
            Map<String, String> result = paymentService.processPaymentReturn(params);

            String status = result.get("status");
            String orderId = result.get("orderId");

            if ("SUCCESS".equals(status)) {
                return new RedirectView("http://localhost:3000/order-success?orderId=" + orderId);
            } else {
                return new RedirectView("http://localhost:3000/order-fail?message=" + result.get("message"));
            }

        } catch (Exception e) {
            return new RedirectView("http://localhost:3000/order-fail?message=Lỗi xử lý kết quả thanh toán");
        }
    }
}
