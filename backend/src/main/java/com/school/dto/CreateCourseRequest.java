package com.school.dto;
import jakarta.validation.constraints.*;

public record CreateCourseRequest(
        @NotBlank(message = "Name is required")
        String name,

        @NotBlank(message = "Code is required")
        String code,

        String description,

        @NotNull(message = "Credits is required")
        @Min(value = 1, message = "Credits must be at least 1")
        Integer credits,

        @Min(value = 1, message = "Max students must be at least 1")
        Integer maxStudents,

        Long teacherId
) {
}
