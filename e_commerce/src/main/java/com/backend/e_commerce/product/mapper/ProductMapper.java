package com.backend.e_commerce.product.mapper;

import com.backend.e_commerce.product.dto.ProductResponse;
import com.backend.e_commerce.product.entity.Product;

public interface ProductMapper {

    ProductResponse toResponse(Product product);
}
