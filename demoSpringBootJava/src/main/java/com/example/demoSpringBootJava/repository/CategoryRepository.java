package com.example.demoSpringBootJava.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demoSpringBootJava.entity.Category;

public interface CategoryRepository extends JpaRepository<Category, Integer> {

    List<Category> findByParentIsNull();

    List<Category> findByNameContainingIgnoreCase(String keyword);

    List<Category> findByParent(Category parent);
    List<Category> findByParentIsNotNull();

}
