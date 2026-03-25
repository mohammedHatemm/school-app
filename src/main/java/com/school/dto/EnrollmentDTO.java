package com.school.dto;
import com.school.model.EnrollmentStatus;
import java.time.LocalDate;

public record EnrollmentDTO(
        Long id,
        Long studentId,
        String studentName,
        Long courseId,
        String courseName,
        LocalDate enrolledAt,
        Double grade,
        EnrollmentStatus status
) {
}
