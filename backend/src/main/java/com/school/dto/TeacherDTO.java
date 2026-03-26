package com.school.dto;
import com.school.model.TeacherRank;

public record TeacherDTO(
        Long id,
        String name,
        String email,
        String phone,
        String subject,
        Double salary,
        TeacherRank teacherRank
) {
}
