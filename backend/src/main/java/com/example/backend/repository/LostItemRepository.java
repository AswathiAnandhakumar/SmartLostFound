
package com.example.backend.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.example.backend.model.LostItem;

public interface LostItemRepository extends MongoRepository<LostItem, String> {

    List<LostItem> findByStudentEmailOrderByCreatedAtDesc(String studentEmail);

}
