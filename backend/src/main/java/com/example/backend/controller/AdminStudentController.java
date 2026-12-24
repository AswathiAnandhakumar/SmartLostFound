package com.example.backend.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.dto.AdminStudentResponse;
import com.example.backend.model.User;
import com.example.backend.repository.UserRepository;

@RestController
@RequestMapping("/api/admin/students")
public class AdminStudentController {

    private final UserRepository userRepository;

    public AdminStudentController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // 1. Get all unique colleges
    @GetMapping("/colleges")
    public ResponseEntity<List<String>> getColleges() {
        return ResponseEntity.ok(
                userRepository.findDistinctCollegeByRole("STUDENT")
        );
    }

    // 2. Get departments inside a selected college
    @GetMapping("/departments")
    public ResponseEntity<List<String>> getDepartments(
            @RequestParam String college) {

        return ResponseEntity.ok(
                userRepository.findDistinctDepartmentByCollegeAndRole(
                        college, "STUDENT")
        );
    }

    // 3. Get semesters inside a selected college and department
    @GetMapping("/semesters")
    public ResponseEntity<List<String>> getSemesters(
            @RequestParam String college,
            @RequestParam String department) {

        return ResponseEntity.ok(
                userRepository.findDistinctSemesterByCollegeAndDepartmentAndRole(
                        college, department, "STUDENT")
        );
    }

    // 4. Get students inside a selected college, department and semester
    @GetMapping
    public ResponseEntity<List<AdminStudentResponse>> getStudents(
            @RequestParam String college,
            @RequestParam String department,
            @RequestParam String semester) {

        List<User> students =
                userRepository.findByCollegeAndDepartmentAndSemesterAndRoleOrderByNameAsc(
                        college, department, semester, "STUDENT");

        List<AdminStudentResponse> response = students.stream()
                .map(student -> new AdminStudentResponse(
                        student.getId(),
                        student.getName(),
                        student.getEmail(),
                        student.getPhone(),
                        student.getCollege(),
                        student.getDepartment(),
                        student.getSemester(),
                        student.getCreatedAt()
                ))
                .toList();

        return ResponseEntity.ok(response);
    }
}