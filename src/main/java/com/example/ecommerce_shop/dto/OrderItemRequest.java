package com.example.ecommerce_shop.dto;

import lombok.Data;

@Data
public class OrderItemRequest {

    private Long productId;
    private Integer quantity;
}
