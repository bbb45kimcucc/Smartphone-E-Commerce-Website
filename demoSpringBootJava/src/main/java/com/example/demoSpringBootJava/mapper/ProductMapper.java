package com.example.demoSpringBootJava.mapper;

import com.example.demoSpringBootJava.dto.ProductDto;
import com.example.demoSpringBootJava.entity.Category;
import com.example.demoSpringBootJava.entity.Product;

public class ProductMapper {

  public static ProductDto toDto(Product p) {
        if (p == null) {
            return null;
        }

        ProductDto dto = ProductDto.builder()
                .id(p.getId())
                .name(p.getName())
                .description(p.getDescription())
                .price(p.getPrice())
                .quantity(p.getQuantity())
                .imageUrl(p.getImageUrl())
                .build();

        if (p.getCategory() != null) {
            dto.setCategoryId(p.getCategory().getId());
            dto.setCategoryName(p.getCategory().getName());
        } else {
            dto.setCategoryId(null);
            dto.setCategoryName(null);
        }

        return dto;
    }

    public static Product toEntity(ProductDto d) {
        if (d == null) {
            return null;
        }

        Product product = Product.builder()
                .id(d.getId())
                .name(d.getName())
                .description(d.getDescription())
                .price(d.getPrice())
                .quantity(d.getQuantity())
                .imageUrl(d.getImageUrl())
                .build();

        return product;
    }


    public static Product toEntity(ProductDto d, Category category) {
        Product entity = toEntity(d);
        entity.setCategory(category);
        return entity;
    }
}
