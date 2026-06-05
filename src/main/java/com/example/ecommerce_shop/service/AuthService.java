package com.example.ecommerce_shop.service;


import com.example.ecommerce_shop.dto.AuthResponse;
import com.example.ecommerce_shop.dto.LoginRequest;
import com.example.ecommerce_shop.dto.RegisterRequest;
import com.example.ecommerce_shop.entity.Role;
import com.example.ecommerce_shop.entity.User;
import com.example.ecommerce_shop.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import com.example.ecommerce_shop.security.JwtService;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public String register(RegisterRequest request){
        if(userRepository.existsByEmail(request.getEmail())){
            return "Email already exists";
        }

        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.ROLE_USER)
                .build();

        userRepository.save(user);

        return "User registered successfully";
    }

    public AuthResponse login(LoginRequest request){
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found "));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())){
            throw new RuntimeException("Invalid passowrd");
        }

        String token = jwtService.generateToken(user);

        return new AuthResponse(token);
    }
}
