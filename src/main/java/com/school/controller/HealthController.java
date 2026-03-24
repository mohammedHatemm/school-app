package com.school.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.Map;

/**
 * Health check endpoint to verify the API is running.
 */
@RestController
@RequestMapping("/api")
public class HealthController {

    @GetMapping("/school")
    public ResponseEntity<Map<String, Object>> health() {
        return ResponseEntity.ok(Map.of(
            "status", "UP",
            "service", "School Management API",
            "timestamp", LocalDateTime.now()
        ));
    }
}
