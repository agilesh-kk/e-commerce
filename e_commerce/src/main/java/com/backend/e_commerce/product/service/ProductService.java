package com.backend.e_commerce.product.service;

import com.backend.e_commerce.product.dto.ProductRequest;
import com.backend.e_commerce.product.dto.ProductResponse;

public interface ProductService {

    ProductResponse create(ProductRequest request);
}
