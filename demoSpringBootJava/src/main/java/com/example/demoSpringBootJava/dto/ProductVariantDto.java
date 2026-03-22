package com.example.demoSpringBootJava.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductVariantDto {
    private Integer id;
    private String color;
    private Double price;
    private Integer stock;
    private String imageUrl;
    private Integer productId;
     private String capacity;
}

