package com.example.demoSpringBootJava.dto;

import java.math.BigDecimal;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class OrderItemDto {
private Integer variantId; 
    private int quantity;
 private BigDecimal price; 

    // Getter và Setter
    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }}
