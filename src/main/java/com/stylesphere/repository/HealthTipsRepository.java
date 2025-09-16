package com.stylesphere.repository;

import com.stylesphere.model.HealthTip;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface HealthTipRepository extends MongoRepository<HealthTip, String> {
    List<HealthTip> findByCategory(String category);
}