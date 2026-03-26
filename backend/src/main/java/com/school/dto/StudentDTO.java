package com.school.dto;

import com.school.model.StudentStatus;

public record StudentDTO(
        Long id,
        String name,
        String email,
        String phone,
        int age,
        String major,
        java.math.BigDecimal gpa,
        Integer year,
        StudentStatus status
) {
}
