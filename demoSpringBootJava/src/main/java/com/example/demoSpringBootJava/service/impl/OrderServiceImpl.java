package com.example.demoSpringBootJava.service.impl;

import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.demoSpringBootJava.dto.OrderDto;
import com.example.demoSpringBootJava.dto.OrderItemDto;
import com.example.demoSpringBootJava.entity.Order;
import com.example.demoSpringBootJava.entity.OrderItem;
import com.example.demoSpringBootJava.entity.ProductVariant;
import com.example.demoSpringBootJava.entity.User;
import com.example.demoSpringBootJava.mapper.OrderMapper;
import com.example.demoSpringBootJava.repository.OrderItemRepository;
import com.example.demoSpringBootJava.repository.OrderRepository;
import com.example.demoSpringBootJava.repository.ProductVariantRepository;
import com.example.demoSpringBootJava.repository.UserRepository;
import com.example.demoSpringBootJava.service.OrderService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final UserRepository userRepository;
    private final ProductVariantRepository productVariantRepository;

    @Override
    public Map<String, Object> createOrder(OrderDto orderRequest) {

        User user = userRepository.findById(orderRequest.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // tạo order
        Order order = new Order();
        order.setUser(user);
        order.setCreatedAt(new Date());
        order.setStatus("PENDING");

        // --- Thêm thông tin khách hàng ---
        order.setCustomerName(orderRequest.getCustomerName());
        order.setCustomerPhone(orderRequest.getCustomerPhone());
        order.setShippingAddress(orderRequest.getShippingAddress());
        order.setEmail(orderRequest.getEmail());

        Order savedOrder = orderRepository.save(order);

        // lưu từng order item
        for (OrderItemDto req : orderRequest.getItems()) {

            ProductVariant variant = productVariantRepository.findById(req.getVariantId())
                    .orElseThrow(() -> new RuntimeException("Variant not found"));

            OrderItem item = new OrderItem();
            item.setOrder(savedOrder);
            item.setVariant(variant);
            item.setQuantity(req.getQuantity());
            item.setPrice(req.getPrice());

            orderItemRepository.save(item);
        }

        return Map.of("orderId", savedOrder.getId());
    }

    @Override
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    @Override
    public Optional<Order> findById(Long id) {
        return orderRepository.findById(id); // Đây mới đúng
    }

    public List<Order> getOrdersByUser(User user) {
        return orderRepository.findByUser(user);
    }

    public Order saveOrder(Order order) {
        return orderRepository.save(order);
    }

    @Override
    public OrderDto cancelOrder(Long id, User user) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        // Chỉ chủ đơn hàng mới được hủy
        if (!order.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("You cannot cancel this order");
        }

        // Không cho hủy nếu đã giao
        if ("COMPLETED".equals(order.getStatus())) {
            throw new RuntimeException("Order has already been completed");
        }

        if ("CANCELLED".equals(order.getStatus())) {
            throw new RuntimeException("Order already cancelled");
        }

        order.setStatus("CANCELLED");

        orderRepository.save(order);

        return OrderMapper.toDto(order);
    }

}
