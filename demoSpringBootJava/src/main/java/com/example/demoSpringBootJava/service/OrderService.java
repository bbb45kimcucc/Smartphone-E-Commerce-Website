package com.example.demoSpringBootJava.service;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import com.example.demoSpringBootJava.dto.OrderDto;
import com.example.demoSpringBootJava.entity.Order;
import com.example.demoSpringBootJava.entity.User;

public interface OrderService {
    Map<String, Object> createOrder(OrderDto request);
    List<Order> getAllOrders();
    Optional<Order> findById(Long id); 
       List<Order> getOrdersByUser(User user);
    OrderDto cancelOrder(Long id, User user);

}
