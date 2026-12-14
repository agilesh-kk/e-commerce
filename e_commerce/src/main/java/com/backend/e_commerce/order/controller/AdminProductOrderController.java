package com.backend.e_commerce.order.controller;

import com.backend.e_commerce.order.dto.OrderResponse;
import com.backend.e_commerce.order.service.OrderService;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/products")
public class AdminProductOrderController {

    private final OrderService orderService;

    public AdminProductOrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @GetMapping("/{productId}/orders")
    public ResponseEntity<List<OrderResponse>> productOrders(@PathVariable Long productId) {
        return ResponseEntity.ok(orderService.getProductOrders(productId));
    }
}
