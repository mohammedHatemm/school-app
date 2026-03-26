package com.school;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

/**
 * Main entry point for the School Management API.
 * 
 * @SpringBootApplication combines:
 * - @Configuration: Marks this as a configuration class
 * - @EnableAutoConfiguration: Auto-configures Spring Boot
 * - @ComponentScan: Scans for components in this package and sub-packages
 */
@SpringBootApplication
@EnableJpaAuditing
@EntityScan("com.school.model")
public class SchoolApplication {

    public static void main(String[] args) {
        SpringApplication.run(SchoolApplication.class, args);
    }
}
