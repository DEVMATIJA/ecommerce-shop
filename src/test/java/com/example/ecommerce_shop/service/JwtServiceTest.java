package com.example.ecommerce_shop.service;

import com.example.ecommerce_shop.entity.Role;
import com.example.ecommerce_shop.entity.User;
import com.example.ecommerce_shop.security.JwtService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

import static org.junit.jupiter.api.Assertions.*;

class JwtServiceTest {

    private JwtService jwtService;

    @BeforeEach
    void setUp() {
        jwtService = new JwtService();

        ReflectionTestUtils.setField(
                jwtService,
                "secretKey",
                "my-super-secret-key-for-jwt-testing-123456789"
        );

        ReflectionTestUtils.setField(
                jwtService,
                "jwtExpiration",
                3600000L
        );
    }

    @Test
    void generateToken_ShouldReturnToken() {
        User user = User.builder()
                .id(1L)
                .fullName("Test User")
                .email("test@gmail.com")
                .role(Role.ROLE_USER)
                .build();

        String token = jwtService.generateToken(user);

        assertNotNull(token);
        assertFalse(token.isEmpty());
    }

    @Test
    void extractEmail_ShouldReturnUserEmail() {
        User user = User.builder()
                .id(1L)
                .fullName("Test User")
                .email("test@gmail.com")
                .role(Role.ROLE_USER)
                .build();

        String token = jwtService.generateToken(user);
        String email = jwtService.extractEmail(token);

        assertEquals("test@gmail.com", email);
    }

    @Test
    void isTokenValid_ShouldReturnTrue_WhenTokenBelongsToUser() {
        User user = User.builder()
                .id(1L)
                .fullName("Test User")
                .email("test@gmail.com")
                .role(Role.ROLE_USER)
                .build();

        String token = jwtService.generateToken(user);

        boolean valid = jwtService.isTokenValid(token, user);

        assertTrue(valid);
    }
}