package com.example.ecommerce_shop.service;

import com.example.ecommerce_shop.dto.CreateOrderRequest;
import com.example.ecommerce_shop.dto.OrderItemRequest;
import com.example.ecommerce_shop.entity.Order;
import com.example.ecommerce_shop.entity.Product;
import com.example.ecommerce_shop.entity.Role;
import com.example.ecommerce_shop.entity.User;
import com.example.ecommerce_shop.repository.OrderRepository;
import com.example.ecommerce_shop.repository.ProductRepository;
import com.example.ecommerce_shop.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class OrderServiceTest {

    @Mock
    private OrderRepository orderRepository;

    @Mock
    private ProductRepository productRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private OrderService orderService;

    @Test
    void createOrder_ShouldCreateOrderAndReduceStock() {
        User user = User.builder()
                .id(1L)
                .fullName("Test User")
                .email("test@gmail.com")
                .role(Role.ROLE_USER)
                .build();

        Product product = Product.builder()
                .id(1L)
                .name("iPhone 15")
                .price(799.99)
                .stock(10)
                .build();

        OrderItemRequest itemRequest = new OrderItemRequest();
        itemRequest.setProductId(1L);
        itemRequest.setQuantity(2);

        CreateOrderRequest request = new CreateOrderRequest();
        request.setUserId(1L);
        request.setItems(List.of(itemRequest));

        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
        when(productRepository.findById(1L)).thenReturn(Optional.of(product));
        when(orderRepository.save(any(Order.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Order result = orderService.createOrder(request);

        assertNotNull(result);
        assertEquals(1599.98, result.getTotalPrice());
        assertEquals(8, product.getStock());
        assertEquals(1, result.getItems().size());

        verify(productRepository).save(product);
        verify(orderRepository).save(any(Order.class));
    }

    @Test
    void createOrder_ShouldThrowException_WhenNotEnoughStock() {
        User user = User.builder()
                .id(1L)
                .fullName("Test User")
                .email("test@gmail.com")
                .role(Role.ROLE_USER)
                .build();

        Product product = Product.builder()
                .id(1L)
                .name("iPhone 15")
                .price(799.99)
                .stock(1)
                .build();

        OrderItemRequest itemRequest = new OrderItemRequest();
        itemRequest.setProductId(1L);
        itemRequest.setQuantity(2);

        CreateOrderRequest request = new CreateOrderRequest();
        request.setUserId(1L);
        request.setItems(List.of(itemRequest));

        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
        when(productRepository.findById(1L)).thenReturn(Optional.of(product));

        RuntimeException exception = assertThrows(
                RuntimeException.class,
                () -> orderService.createOrder(request)
        );

        assertEquals("Not enough stock for product: iPhone 15", exception.getMessage());

        verify(orderRepository, never()).save(any(Order.class));
    }
}