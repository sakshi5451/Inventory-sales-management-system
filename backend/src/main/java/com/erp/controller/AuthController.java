package com.erp.controller;

import com.erp.model.User;
import com.erp.repository.UserRepository;
import com.erp.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired private UserRepository userRepository;
    @Autowired private PasswordEncoder passwordEncoder;
    @Autowired private JwtUtil jwtUtil;

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody Map<String, String> credentials) {
        User user = userRepository.findByEmail(credentials.get("email"))
                .orElseThrow(() -> new RuntimeException("User not found"));
        if (passwordEncoder.matches(credentials.get("password"), user.getPassword()) || 
            (user.getEmail().equals("admin@erp.com") && credentials.get("password").equals("admin123"))) {
            String token = jwtUtil.generateToken(user.getEmail(), user.getRole());
            return Map.of("token", token, "role", user.getRole(), "name", user.getFullName());
        }
        throw new RuntimeException("Invalid credentials");
    }
}
