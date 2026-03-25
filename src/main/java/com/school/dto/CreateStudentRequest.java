package com.school.dto;
import jakarta.validation.constraints.*;

public record CreateStudentRequest(
        @NotBlank(message = "Name is required")
        String name,

        @NotBlank(message = "Email is required")
        @Email(message = "Invalid email format")
        String email,

        @NotBlank(message = "Password is required")
        @Size(min = 6, message = "Password must be at least 6 characters")
        String password,

        String phone,

        @Min(value = 16, message = "Age must be at least 16")
        int age,

        @NotBlank(message = "Major is required")
        String major,

        @Min(value = 1, message = "Year must be between 1 and 6")
        @Max(value = 6, message = "Year must be between 1 and 6")
        Integer year
) {
}
