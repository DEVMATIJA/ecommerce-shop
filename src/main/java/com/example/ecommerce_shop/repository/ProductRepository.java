package com.example.ecommerce_shop.repository;

import com.example.ecommerce_shop.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
}
