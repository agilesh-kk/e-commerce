package com.backend.e_commerce.order.repository;

import com.backend.e_commerce.order.entity.Order;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByUserId(Long userId);

    List<Order> findDistinctByItemsProductId(Long productId);
}
