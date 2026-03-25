package com.school.dto;

public record CourseDTO(
        Long id,
        String name,
        String code,
        String description,
        Integer credits,
        Integer maxStudents,
        Long teacherId,
        String teacherName,
        int enrolledCount
) {
}
