package com.backend.e_commerce.order.mapper.impl;

import com.backend.e_commerce.order.dto.OrderItemResponse;
import com.backend.e_commerce.order.dto.OrderResponse;
import com.backend.e_commerce.order.entity.Order;
import com.backend.e_commerce.order.entity.OrderItem;
import com.backend.e_commerce.order.mapper.OrderMapper;
import java.util.List;
import org.springframework.stereotype.Component;

@Component
public class OrderMapperImpl implements OrderMapper {

    @Override
    public OrderResponse toResponse(Order order) {
        List<OrderItemResponse> items = order.getItems().stream()
                .map(this::toItemResponse)
                .toList();
        return OrderResponse.builder()
                .id(order.getId())
                .orderDate(order.getOrderDate())
                .totalAmount(order.getTotalAmount())
                .items(items)
                .build();
    }

    private OrderItemResponse toItemResponse(OrderItem item) {
        return OrderItemResponse.builder()
                .productId(item.getProduct().getId())
                .productName(item.getProductName())
                .quantity(item.getQuantity())
                .unitPrice(item.getUnitPrice())
                .subtotal(item.getSubtotal())
                .build();
    }
}
