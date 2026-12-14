package com.backend.e_commerce.order.service.impl;

import com.backend.e_commerce.exception.BadRequestException;
import com.backend.e_commerce.exception.ForbiddenException;
import com.backend.e_commerce.exception.ResourceNotFoundException;
import com.backend.e_commerce.order.dto.CheckoutItem;
import com.backend.e_commerce.order.dto.CheckoutRequest;
import com.backend.e_commerce.order.dto.OrderResponse;
import com.backend.e_commerce.order.entity.Order;
import com.backend.e_commerce.order.entity.OrderItem;
import com.backend.e_commerce.order.mapper.OrderMapper;
import com.backend.e_commerce.order.repository.OrderRepository;
import com.backend.e_commerce.order.service.OrderService;
import com.backend.e_commerce.product.entity.Product;
import com.backend.e_commerce.product.repository.ProductRepository;
import com.backend.e_commerce.user.entity.User;
import com.backend.e_commerce.user.service.UserService;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserService userService;
    private final OrderMapper orderMapper;

    public OrderServiceImpl(OrderRepository orderRepository, ProductRepository productRepository,
            UserService userService, OrderMapper orderMapper) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.userService = userService;
        this.orderMapper = orderMapper;
    }

    @Override
    @Transactional
    public OrderResponse checkout(CheckoutRequest request, String customerEmail) {
        User user = userService.getByEmail(customerEmail);

        Order order = Order.builder()
                .user(user)
                .totalAmount(BigDecimal.ZERO)
                .build();

        BigDecimal total = BigDecimal.ZERO;
        for (CheckoutItem item : request.getItems()) {
            Product product = productRepository.findById(item.getProductId())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Product not found with id: " + item.getProductId()));

            if (!product.isActive()) {
                throw new BadRequestException("Product is not available: " + product.getName());
            }
            if (item.getQuantity() > product.getStockQuantity()) {
                throw new BadRequestException(
                        "Insufficient stock for product: " + product.getName()
                                + " (available: " + product.getStockQuantity() + ")");
            }

            product.setStockQuantity(product.getStockQuantity() - item.getQuantity());

            BigDecimal unitPrice = product.getPrice();
            BigDecimal subtotal = unitPrice.multiply(BigDecimal.valueOf(item.getQuantity()));

            OrderItem orderItem = OrderItem.builder()
                    .product(product)
                    .productName(product.getName())
                    .quantity(item.getQuantity())
                    .unitPrice(unitPrice)
                    .subtotal(subtotal)
                    .build();
            order.addItem(orderItem);

            total = total.add(subtotal);
        }

        order.setTotalAmount(total);
        Order saved = orderRepository.save(order);
        return orderMapper.toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> getMyOrders(String email) {
        User user = userService.getByEmail(email);
        return orderRepository.findByUserId(user.getId()).stream()
                .map(orderMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public OrderResponse getBill(Long orderId, Authentication authentication) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + orderId));

        boolean isAdmin = authentication.getAuthorities().stream()
                .anyMatch(authority -> "ROLE_ADMIN".equals(authority.getAuthority()));
        boolean isOwner = order.getUser().getEmail().equals(authentication.getName());

        if (!isAdmin && !isOwner) {
            throw new ForbiddenException("You are not allowed to view this order");
        }
        return orderMapper.toResponse(order);
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> getUserOrders(Long userId) {
        return orderRepository.findByUserId(userId).stream()
                .map(orderMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> getProductOrders(Long productId) {
        return orderRepository.findDistinctByItemsProductId(productId).stream()
                .map(orderMapper::toResponse)
                .toList();
    }
}
