package com.example.backend.service;

import java.util.Locale;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.example.backend.dto.LoginRequest;
import com.example.backend.dto.RegisterRequest;
import com.example.backend.dto.UpdateProfileRequest;
import com.example.backend.model.User;
import com.example.backend.repository.UserRepository;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    // Student Registration
    public User register(RegisterRequest request) {

        String email = request.email().trim().toLowerCase(Locale.ROOT);

        if (userRepository.existsByEmail(email)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email is already registered"
            );
        }

        User user = new User();

        user.setName(request.name().trim());
        user.setEmail(email);
        user.setPhone(request.phone().trim());
        user.setDepartment(request.department().trim());
        user.setSemester(request.semester().trim());
        user.setCollege(request.college().trim());
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setRole("STUDENT");

        return userRepository.save(user);
    }

    // Student Login
    public Map<String, Object> login(LoginRequest request) {

        String email = request.email().trim().toLowerCase(Locale.ROOT);

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Invalid email or password"
                ));

        boolean passwordMatches = passwordEncoder.matches(
                request.password(),
                user.getPasswordHash()
        );

        if (!passwordMatches) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid email or password"
            );
        }

        String token = jwtService.generateToken(user.getEmail());

        return Map.of(
                "status", "success",
                "message", "Login successful",
                "token", token,
                "user", getUserDetails(user)
        );
    }

    // Update Student Profile
    public Map<String, Object> updateProfile(
            String currentEmail,
            UpdateProfileRequest request) {

        User user = userRepository.findByEmail(currentEmail)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Student not found"
                ));

        String newEmail = request.getEmail()
                .trim()
                .toLowerCase(Locale.ROOT);

        if (!newEmail.equalsIgnoreCase(currentEmail)
                && userRepository.existsByEmail(newEmail)) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "This email is already registered"
            );
        }

        user.setName(request.getName().trim());
        user.setEmail(newEmail);
        user.setPhone(request.getPhone().trim());
        user.setCollege(request.getCollege().trim());
        user.setDepartment(request.getDepartment().trim());
        user.setSemester(request.getSemester().trim());

        User updatedUser = userRepository.save(user);

        // Generate a new token in case the email changed
        String newToken = jwtService.generateToken(updatedUser.getEmail());

        return Map.of(
                "status", "success",
                "message", "Profile updated successfully",
                "token", newToken,
                "user", getUserDetails(updatedUser)
        );
    }

    // Common Student Details Response
    private Map<String, Object> getUserDetails(User user) {

        return Map.of(
                "id", user.getId(),
                "name", user.getName(),
                "email", user.getEmail(),
                "phone", user.getPhone(),
                "college", user.getCollege(),
                "department", user.getDepartment(),
                "semester", user.getSemester(),
                "role", user.getRole()
        );
    }
}