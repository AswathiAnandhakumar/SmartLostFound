package com.example.backend.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.example.backend.model.User;
import com.example.backend.repository.UserRepository;

@Configuration
public class AdminAccountInitializer {

    @Bean
    public CommandLineRunner createAdmin(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            @Value("${app.admin.email}") String adminEmail,
            @Value("${app.admin.password}") String adminPassword) {

        return args -> {

            if (userRepository.existsByEmail(adminEmail)) {

                User existingAdmin = userRepository
                        .findByEmail(adminEmail)
                        .orElseThrow();

                if (!"ADMIN".equals(existingAdmin.getRole())) {
                    throw new IllegalStateException(
                            "Configured admin email belongs to a non-admin account."
                    );
                }

                System.out.println("Admin account already exists.");

                return;
            }

            User admin = new User();

            admin.setName("System Administrator");
            admin.setEmail(adminEmail);
            admin.setPasswordHash(
                    passwordEncoder.encode(adminPassword)
            );
            admin.setRole("ADMIN");

            userRepository.save(admin);

            System.out.println("Admin account created successfully.");
        };
    }
}
