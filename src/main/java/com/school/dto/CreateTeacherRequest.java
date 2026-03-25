package com.school.dto;
import jakarta.validation.constraints.*;

public record CreateTeacherRequest(
        @NotBlank(message = "Name is required")
        String name,

        @NotBlank(message = "Email is required")
        @Email(message = "Invalid email format")
        String email,

        @NotBlank(message = "Password is required")
        String password,

        String phone,
        int age,

        @NotBlank(message = "Subject is required")
        String subject,

        @Positive(message = "Salary must be positive")
        Double salary
) {
}
