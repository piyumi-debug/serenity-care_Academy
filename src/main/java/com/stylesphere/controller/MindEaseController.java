package com.stylesphere.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.*;
import org.springframework.web.client.RestTemplate;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.*;

@RestController
@RequestMapping("/api")
public class StyloController {

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    @PostMapping("/chat")
    public String chat(@RequestBody String prompt) {
        String ollamaUrl = "http://localhost:11434/api/generate";

        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("model", "llama3");
        requestBody.put("prompt", "You are MindEase 👂 — a compassionate mental health assistant. Respond empathetically and guide users to appropriate resources.");        requestBody.put("stream", false);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Map<String, Object>> requestEntity = new HttpEntity<>(requestBody, headers);

        try {
            ResponseEntity<String> response = restTemplate.postForEntity(ollamaUrl, requestEntity, String.class);

            JsonNode jsonNode = objectMapper.readTree(response.getBody());
            String aiReply = jsonNode.get("response").asText().trim();

            // Return clean reply
            return aiReply;
        } catch (Exception e) {
            System.err.println("Ollama error: " + e.getMessage());
            return "Error communicating with AI backend.";
        }
    }
}