package com.example.ecommerce_shop.controller;


import com.example.ecommerce_shop.dto.AuthResponse;
import com.example.ecommerce_shop.dto.LoginRequest;
import com.example.ecommerce_shop.dto.RegisterRequest;
import com.example.ecommerce_shop.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public String register(@RequestBody RegisterRequest request){
        return authService.register(request);
    }

    @PostMapping("/login")
    public AuthResponse login(@RequestBody LoginRequest request){
        return authService.login(request);
    }
}
