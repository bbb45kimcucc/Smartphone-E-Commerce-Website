package com.example.demoSpringBootJava.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demoSpringBootJava.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Integer> {

    List<Product> findByNameContainingIgnoreCase(String keyword);

 List<Product> findByDeletedFalse(); // chỉ lấy sản phẩm chưa bị xóa
    List<Product> findByDeletedTrue();
      List<Product> findByCategoryIdAndIdNot(Long categoryId, Long id);
      List<Product> findByCategory_Id(Integer categoryId);

   }
