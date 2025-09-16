package com.stylesphere.controller;

import com.stylesphere.model.Medication;
import com.stylesphere.repository.MedicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/medications")
public class MedicationController {

    @Autowired
    private MedicationRepository medicationRepository;

    @GetMapping
    public List<Medication> getAllMedications() {
        return medicationRepository.findAll();
    }

    @PostMapping
    public Medication create(@RequestBody Medication product) {
        return medicationRepository.save(product);
    }

    @PutMapping("/{id}")
    public Medication update(@PathVariable String id, @RequestBody Medication updatedProduct) {
        return medicationRepository.findById(id)
                .map(product -> {
                    product.setName(updatedProduct.getName());
                    product.setDescription(updatedProduct.getDescription());
                    product.setPrice(updatedProduct.getPrice());
                    product.setManufacturer(updatedProduct.getManufacturer());
                    product.setRequiresPrescription(updatedProduct.isRequiresPrescription());
                    product.setExpiryDate(updatedProduct.getExpiryDate());
                    product.setStock(updatedProduct.getStock());
                    product.setImage(updatedProduct.getImage());

                    return medicationRepository.save(product);
                })
                .orElseThrow(() -> new RuntimeException("Medication not found with ID: " + id));
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable String id) {
        medicationRepository.deleteById(id);
    }
}
