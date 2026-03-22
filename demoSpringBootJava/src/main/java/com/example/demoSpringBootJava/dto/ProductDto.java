package com.example.demoSpringBootJava.dto;

import java.util.List;

import org.springframework.hateoas.RepresentationModel;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;   // ⭐ PHẢI IMPORT

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonIgnoreProperties(ignoreUnknown = true)  
public class ProductDto extends RepresentationModel<ProductDto> {
    private Integer id;
    private String name;
    private String description;
    private Double price; 
    private Integer quantity;
    private String imageUrl;
    private Integer categoryId; 
    private String categoryName; 
    private List<ProductVariantDto> variants;
}
