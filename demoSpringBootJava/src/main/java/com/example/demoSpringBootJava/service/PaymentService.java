package com.example.demoSpringBootJava.service;

import java.util.Map;

import com.example.demoSpringBootJava.dto.PaymentRequestDto;

public interface PaymentService {
    String createPaymentUrl(PaymentRequestDto request) throws Exception; // Trả về URL để redirect người dùng
    Map<String, String> processPaymentReturn(Map<String, String> params) throws Exception; // Xử lý kết quả từ cổng thanh toán
}