package com.example.backend.controller;

import java.util.Map;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.dto.LoginRequest;
import com.example.backend.dto.RegisterRequest;
import com.example.backend.model.User;
import com.example.backend.service.AuthService;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.security.core.Authentication;
import com.example.backend.dto.UpdateProfileRequest;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // Student Registration API
    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(
            @Valid @RequestBody RegisterRequest request) {

        User user = authService.register(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(
                Map.of(
                        "status", "success",
                        "message", "Student registered successfully",
                        "user", Map.of(
                            "id", user.getId(),
                            "name", user.getName(),
                            "email", user.getEmail(),
                            "phone", user.getPhone(),
                            "college", user.getCollege(),
                            "department", user.getDepartment(),
                            "semester", user.getSemester(),
                            "role", user.getRole()
)
                )
        );
    }

    // Student Login API
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(
            @Valid @RequestBody LoginRequest request) {

        Map<String, Object> response = authService.login(request);

        return ResponseEntity.ok(response);
    }

    // Update Student Profile
@PutMapping("/profile")
public ResponseEntity<Map<String, Object>> updateProfile(
        @Valid @RequestBody UpdateProfileRequest request,
        Authentication authentication) {

    Map<String, Object> response = authService.updateProfile(
            authentication.getName(),
            request
    );

    return ResponseEntity.ok(response);
}
}