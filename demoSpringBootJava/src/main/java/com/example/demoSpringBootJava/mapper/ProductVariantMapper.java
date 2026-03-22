package com.example.demoSpringBootJava.mapper;

import com.example.demoSpringBootJava.dto.ProductVariantDto;
import com.example.demoSpringBootJava.entity.Product;
import com.example.demoSpringBootJava.entity.ProductVariant;

public class ProductVariantMapper {

    public static ProductVariantDto toDto(ProductVariant variant) {
        return ProductVariantDto.builder()
                .id(variant.getId())
                .color(variant.getColor())
                .price(variant.getPrice())
                .stock(variant.getStock())
                .imageUrl(variant.getImageUrl())
                .capacity(variant.getCapacity())
                .productId(variant.getProduct() != null ? variant.getProduct().getId() : null)
                .build();
    }

    public static ProductVariant toEntity(ProductVariantDto dto, Product product) {
        return ProductVariant.builder()
                .id(dto.getId())
                .color(dto.getColor())
                .price(dto.getPrice())
                .stock(dto.getStock())
                .imageUrl(dto.getImageUrl())
                .capacity(dto.getCapacity())
                .product(product)
                .build();
    }
}
