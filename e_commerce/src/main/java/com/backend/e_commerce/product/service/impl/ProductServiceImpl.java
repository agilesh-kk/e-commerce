package com.backend.e_commerce.product.service.impl;

import com.backend.e_commerce.product.dto.ProductRequest;
import com.backend.e_commerce.product.dto.ProductResponse;
import com.backend.e_commerce.product.entity.Product;
import com.backend.e_commerce.product.mapper.ProductMapper;
import com.backend.e_commerce.product.repository.ProductRepository;
import com.backend.e_commerce.product.service.ProductService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final ProductMapper productMapper;

    public ProductServiceImpl(ProductRepository productRepository, ProductMapper productMapper) {
        this.productRepository = productRepository;
        this.productMapper = productMapper;
    }

    @Override
    @Transactional
    public ProductResponse create(ProductRequest request) {
        Product product = Product.builder()
                .name(request.getName())
                .description(request.getDescription())
                .price(request.getPrice())
                .stockQuantity(request.getStockQuantity())
                .active(true)
                .build();
        Product saved = productRepository.save(product);
        return productMapper.toResponse(saved);
    }
}
