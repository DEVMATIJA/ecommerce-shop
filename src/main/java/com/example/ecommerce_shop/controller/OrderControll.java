package com.example.ecommerce_shop.controller;


import com.example.ecommerce_shop.dto.CreateOrderRequest;
import com.example.ecommerce_shop.entity.Order;
import com.example.ecommerce_shop.repository.OrderRepository;
import com.example.ecommerce_shop.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class OrderControll {

    private final OrderService orderService;
    private final OrderRepository orderRepository;

    @PostMapping
    public Order createOrder(
            @RequestBody CreateOrderRequest request,
            @org.springframework.security.core.annotation.AuthenticationPrincipal com.example.ecommerce_shop.entity.User user
    ) {
        request.setUserId(user.getId());
        return orderService.createOrder(request);
    }

    @GetMapping
    public List<Order> getAllOrders(){
        return orderRepository.findAll();
    }
}
