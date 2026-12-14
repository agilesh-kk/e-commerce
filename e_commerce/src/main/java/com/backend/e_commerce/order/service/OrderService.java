package com.backend.e_commerce.order.service;

import com.backend.e_commerce.order.dto.CheckoutRequest;
import com.backend.e_commerce.order.dto.OrderResponse;

public interface OrderService {

    OrderResponse checkout(CheckoutRequest request, String customerEmail);
}
