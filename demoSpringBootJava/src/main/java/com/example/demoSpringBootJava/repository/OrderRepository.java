package com.example.demoSpringBootJava.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demoSpringBootJava.entity.Order;
import com.example.demoSpringBootJava.entity.User;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUser(User user);
}
