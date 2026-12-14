package com.backend.e_commerce.order.service;

import com.backend.e_commerce.order.dto.CheckoutRequest;
import com.backend.e_commerce.order.dto.OrderResponse;
import java.util.List;
import org.springframework.security.core.Authentication;

public interface OrderService {

    OrderResponse checkout(CheckoutRequest request, String customerEmail);

    List<OrderResponse> getMyOrders(String email);

    OrderResponse getBill(Long orderId, Authentication authentication);

    List<OrderResponse> getUserOrders(Long userId);

    List<OrderResponse> getProductOrders(Long productId);
}
