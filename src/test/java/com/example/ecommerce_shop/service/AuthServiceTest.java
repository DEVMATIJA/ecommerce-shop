package com.example.ecommerce_shop.service;

import com.example.ecommerce_shop.dto.AuthResponse;
import com.example.ecommerce_shop.dto.LoginRequest;
import com.example.ecommerce_shop.dto.RegisterRequest;
import com.example.ecommerce_shop.entity.Role;
import com.example.ecommerce_shop.entity.User;
import com.example.ecommerce_shop.repository.UserRepository;
import com.example.ecommerce_shop.security.JwtService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private BCryptPasswordEncoder passwordEncoder;

    @Mock
    private JwtService jwtService;

    @InjectMocks
    private AuthService authService;

    @Test
    void register_ShouldRegisterUser_WhenEmailDoesNotExist() {
        RegisterRequest request = new RegisterRequest();
        request.setFullName("Test User");
        request.setEmail("test@gmail.com");
        request.setPassword("123456");

        when(userRepository.existsByEmail("test@gmail.com")).thenReturn(false);
        when(passwordEncoder.encode("123456")).thenReturn("encodedPassword");

        String result = authService.register(request);

        assertEquals("User registered successfully", result);

        verify(userRepository).save(any(User.class));
        verify(passwordEncoder).encode("123456");
    }

    @Test
    void register_ShouldReturnMessage_WhenEmailAlreadyExists() {
        RegisterRequest request = new RegisterRequest();
        request.setFullName("Test User");
        request.setEmail("test@gmail.com");
        request.setPassword("123456");

        when(userRepository.existsByEmail("test@gmail.com")).thenReturn(true);

        String result = authService.register(request);

        assertEquals("Email already exists", result);

        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    void login_ShouldReturnToken_WhenCredentialsAreValid() {
        LoginRequest request = new LoginRequest();
        request.setEmail("test@gmail.com");
        request.setPassword("123456");

        User user = User.builder()
                .id(1L)
                .fullName("Test User")
                .email("test@gmail.com")
                .password("encodedPassword")
                .role(Role.ROLE_USER)
                .build();

        when(userRepository.findByEmail("test@gmail.com")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("123456", "encodedPassword")).thenReturn(true);
        when(jwtService.generateToken(user)).thenReturn("fake-jwt-token");

        AuthResponse response = authService.login(request);

        assertNotNull(response);
        assertEquals("fake-jwt-token", response.getToken());

        verify(jwtService).generateToken(user);
    }

    @Test
    void login_ShouldThrowException_WhenPasswordIsInvalid() {
        LoginRequest request = new LoginRequest();
        request.setEmail("test@gmail.com");
        request.setPassword("wrong-password");

        User user = User.builder()
                .id(1L)
                .fullName("Test User")
                .email("test@gmail.com")
                .password("encodedPassword")
                .role(Role.ROLE_USER)
                .build();

        when(userRepository.findByEmail("test@gmail.com")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("wrong-password", "encodedPassword")).thenReturn(false);

        RuntimeException exception = assertThrows(
                RuntimeException.class,
                () -> authService.login(request)
        );

        assertEquals("Invalid passowrd", exception.getMessage());

        verify(jwtService, never()).generateToken(any(User.class));
    }
}