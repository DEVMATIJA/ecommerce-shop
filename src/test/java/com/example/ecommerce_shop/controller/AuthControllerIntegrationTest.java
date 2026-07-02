package com.example.ecommerce_shop.controller;

import com.example.ecommerce_shop.dto.LoginRequest;
import com.example.ecommerce_shop.dto.RegisterRequest;
import com.example.ecommerce_shop.entity.Role;
import com.example.ecommerce_shop.entity.User;
import com.example.ecommerce_shop.repository.UserRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class AuthControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;


    private final ObjectMapper objectMapper = new ObjectMapper();

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    @Test
    void register_ShouldReturnSuccessMessage() throws Exception {
        RegisterRequest request = new RegisterRequest();
        request.setFullName("Integration Test User");
        request.setEmail("integration_register@gmail.com");
        request.setPassword("123456");

        userRepository.findByEmail("integration_register@gmail.com")
                .ifPresent(userRepository::delete);

        mockMvc.perform(
                        post("/api/auth/register")
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(request))
                )
                .andExpect(status().isOk())
                .andExpect(content().string("User registered successfully"));
    }

    @Test
    void login_ShouldReturnToken_WhenCredentialsAreValid() throws Exception {
        String email = "integration_login@gmail.com";

        userRepository.findByEmail(email)
                .ifPresent(userRepository::delete);

        User user = User.builder()
                .fullName("Login Test User")
                .email(email)
                .password(passwordEncoder.encode("123456"))
                .role(Role.ROLE_USER)
                .build();

        userRepository.save(user);

        LoginRequest request = new LoginRequest();
        request.setEmail(email);
        request.setPassword("123456");

        mockMvc.perform(
                        post("/api/auth/login")
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(request))
                )
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").exists());
    }
}