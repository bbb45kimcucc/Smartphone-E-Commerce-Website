package com.example.demoSpringBootJava.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demoSpringBootJava.entity.ProductVariant;

public interface ProductVariantRepository extends JpaRepository<ProductVariant, Integer> {
    List<ProductVariant> findByProductId(Integer productId);
}
