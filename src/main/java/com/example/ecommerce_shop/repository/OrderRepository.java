package com.example.ecommerce_shop.repository;

import com.example.ecommerce_shop.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Order, Long> {
}
