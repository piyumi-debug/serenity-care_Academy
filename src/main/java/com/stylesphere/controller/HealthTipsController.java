package com.stylesphere.controller;

import com.stylesphere.model.HealthTip;
import com.stylesphere.repository.HealthTipRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;

@RestController
@RequestMapping("/api/health-tips")
@CrossOrigin(origins = "http://localhost:3000")
public class HealthTipController {

    @Autowired
    private HealthTipRepository repository;

    @GetMapping
    public List<HealthTip> getAllTips() {
        return repository.findAll();
    }

    @PostMapping
    public HealthTip createTip(@RequestBody HealthTip tip) {
        tip.setAddedAt(new Date());
        return repository.save(tip);
    }

    @DeleteMapping("/{id}")
    public void deleteTip(@PathVariable String id) {
        repository.deleteById(id);
    }
}