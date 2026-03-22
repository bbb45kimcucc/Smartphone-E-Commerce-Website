package com.example.demoSpringBootJava.dto;

import java.util.List;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class OrderDto {
     private Long id;  
 private Long userId;
    private String customerName;       // Họ tên khách hàng
    private String customerPhone;      // Số điện thoại
    private String shippingAddress;    // Địa chỉ giao hàng
    private String email;    
    private String status;          // Email khách hàng (nếu có)
    private List<OrderItemDto> items;}
