package com.example.backend.dto;

import java.time.Instant;

public record AdminStudentResponse(
        String id,
        String name,
        String email,
        String phone,
        String college,
        String department,
        String semester,
        Instant createdAt
) {
}