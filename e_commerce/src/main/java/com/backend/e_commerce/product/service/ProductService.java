package com.backend.e_commerce.product.service;

import com.backend.e_commerce.product.dto.ProductRequest;
import com.backend.e_commerce.product.dto.ProductResponse;
import com.backend.e_commerce.product.dto.ProductUpdateRequest;
import java.util.List;

public interface ProductService {

    ProductResponse create(ProductRequest request);

    List<ProductResponse> getActive();

    ProductResponse getActiveById(Long id);

    ProductResponse update(Long id, ProductUpdateRequest request);

    void softDelete(Long id);

    ProductResponse restore(Long id);

    List<ProductResponse> getAll();
}
