package com.example.demoSpringBootJava.mapper;

import java.math.BigDecimal; // Import BigDecimal
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

import com.example.demoSpringBootJava.dto.OrderDto;
import com.example.demoSpringBootJava.dto.OrderItemDto;
import com.example.demoSpringBootJava.entity.Order;
import com.example.demoSpringBootJava.entity.OrderItem;

public class OrderMapper {

    public static OrderDto toDto(Order order) {
        if (order == null) {
            return null;
        }

        OrderDto dto = new OrderDto();

        dto.setId(order.getId());  // <-- QUAN TRỌNG NHẤT
        dto.setUserId(order.getUser() != null ? order.getUser().getId() : null);
        dto.setCustomerName(order.getCustomerName());
        dto.setCustomerPhone(order.getCustomerPhone());
        dto.setShippingAddress(order.getShippingAddress());
        dto.setEmail(order.getEmail());
        dto.setStatus(order.getStatus());

        List<OrderItem> items = order.getItems();
        dto.setItems(items != null
                ? items.stream().map(OrderMapper::toItemDto).collect(Collectors.toList())
                : Collections.emptyList()
        );

        return dto;
    }

    public static OrderItemDto toItemDto(OrderItem item) {
        if (item == null) {
            return null;
        }

        OrderItemDto dto = new OrderItemDto();
        dto.setVariantId(item.getVariant() != null ? item.getVariant().getId() : 0);
        dto.setQuantity(item.getQuantity());
        dto.setPrice(item.getPrice() != null ? item.getPrice() : BigDecimal.ZERO);

        return dto;
    }

    // Chuyển từ DTO sang Entity
    public static Order toEntity(OrderDto dto) {
        if (dto == null) {
            return null;
        }

        Order order = new Order();
        // Chú ý: phải set user từ userRepository nếu cần
        // order.setUser(userRepository.findById(dto.getUserId()).orElse(null));

        // Set thông tin khách hàng
        dto.setId(order.getId());
        order.setCustomerName(dto.getCustomerName());
        order.setCustomerPhone(dto.getCustomerPhone());
        order.setShippingAddress(dto.getShippingAddress());
        order.setEmail(dto.getEmail());

        if (dto.getItems() != null) {
            order.setItems(dto.getItems().stream()
                    .map(OrderMapper::toItemEntity)
                    .collect(Collectors.toList()));
        } else {
            order.setItems(Collections.emptyList());
        }

        return order;
    }

    public static OrderItem toItemEntity(OrderItemDto dto) {
        if (dto == null) {
            return null;
        }

        OrderItem item = new OrderItem();
        // item.setVariant(variantRepository.findById(dto.getVariantId()).orElse(null));
        item.setQuantity(dto.getQuantity());
        item.setPrice(dto.getPrice() != null ? dto.getPrice() : BigDecimal.ZERO);

        return item;
    }

}
