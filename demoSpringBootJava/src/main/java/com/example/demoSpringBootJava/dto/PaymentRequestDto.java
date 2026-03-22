package com.example.demoSpringBootJava.dto;

import java.math.BigDecimal;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PaymentRequestDto {
    private Long orderId;
    private BigDecimal amount;
    private String orderInfo;
    private String bankCode;
}
