
package com.example.backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.model.LostItem;
import com.example.backend.repository.LostItemRepository;
import com.example.backend.repository.UserRepository;

@RestController
@RequestMapping("/api/student/lost-items")
public class LostItemController {

    private final LostItemRepository lostItemRepository;
    private final UserRepository userRepository;

    public LostItemController(
            LostItemRepository lostItemRepository,
            UserRepository userRepository) {
        this.lostItemRepository = lostItemRepository;
        this.userRepository = userRepository;
    }

    @PostMapping
    public ResponseEntity<?> createLostItem(
            @RequestBody LostItem lostItem,
            Authentication authentication) {

        if (lostItem.getItemName() == null ||
                lostItem.getItemName().trim().length() < 2) {
            return ResponseEntity.badRequest()
                    .body("Item name must contain at least 2 characters.");
        }

        if (lostItem.getDescription() == null ||
                lostItem.getDescription().trim().length() < 5) {
            return ResponseEntity.badRequest()
                    .body("Description must contain at least 5 characters.");
        }

        if (lostItem.getLocation() == null ||
                lostItem.getLocation().trim().isEmpty()) {
            return ResponseEntity.badRequest()
                    .body("Location is required.");
        }

        String studentEmail = authentication.getName();

        if (userRepository.findByEmail(studentEmail).isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Student account not found.");
        }

        lostItem.setId(null);
        lostItem.setItemName(lostItem.getItemName().trim());
        lostItem.setDescription(lostItem.getDescription().trim());
        lostItem.setLocation(lostItem.getLocation().trim());
        lostItem.setStudentEmail(studentEmail);
        lostItem.setImageUrl(null);
        lostItem.setStatus("PENDING");

        LostItem savedItem = lostItemRepository.save(lostItem);

        return ResponseEntity.status(HttpStatus.CREATED).body(savedItem);
    }

    @GetMapping("/my-reports")
    public ResponseEntity<List<LostItem>> getMyReports(
            Authentication authentication) {

        String studentEmail = authentication.getName();

        List<LostItem> reports =
                lostItemRepository.findByStudentEmailOrderByCreatedAtDesc(
                        studentEmail);

        return ResponseEntity.ok(reports);
    }
        @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteMyReport(
            @PathVariable String id,
            Authentication authentication) {

        LostItem item = lostItemRepository.findById(id).orElse(null);

        // Students can remove only their own reports
        if (item == null ||
                !authentication.getName().equals(item.getStudentEmail())) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Report not found.");
        }

        lostItemRepository.delete(item);
        return ResponseEntity.noContent().build();
    }
}

