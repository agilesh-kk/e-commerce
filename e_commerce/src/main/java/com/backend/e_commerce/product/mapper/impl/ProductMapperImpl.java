package com.backend.e_commerce.product.mapper.impl;

import com.backend.e_commerce.product.dto.ProductResponse;
import com.backend.e_commerce.product.entity.Product;
import com.backend.e_commerce.product.mapper.ProductMapper;
import org.springframework.stereotype.Component;

@Component
public class ProductMapperImpl implements ProductMapper {

    @Override
    public ProductResponse toResponse(Product product) {
        return ProductResponse.builder()
                .id(product.getId())
                .name(product.getName())
                .description(product.getDescription())
                .price(product.getPrice())
                .stockQuantity(product.getStockQuantity())
                .active(product.isActive())
                .build();
    }
}
