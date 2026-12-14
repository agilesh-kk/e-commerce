package com.backend.e_commerce.order.mapper;

import com.backend.e_commerce.order.dto.OrderResponse;
import com.backend.e_commerce.order.entity.Order;

public interface OrderMapper {

    OrderResponse toResponse(Order order);
}
