package com.example.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.example.backend.model.User;

public interface UserRepository extends MongoRepository<User, String> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    // Get unique colleges containing students
    List<String> findDistinctCollegeByRole(String role);

    // Get unique departments inside a selected college
    List<String> findDistinctDepartmentByCollegeAndRole(
            String college, String role);

    // Get unique semesters inside a selected college and department
    List<String> findDistinctSemesterByCollegeAndDepartmentAndRole(
            String college, String department, String role);

    // Get students inside a selected college, department and semester
    List<User> findByCollegeAndDepartmentAndSemesterAndRoleOrderByNameAsc(
            String college,
            String department,
            String semester,
            String role);
}