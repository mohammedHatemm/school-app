package com.school.model;

import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "enrollments" , uniqueConstraints = {
        @UniqueConstraint(columnNames = {"student_id" , "course_id"})
})
public class Enrollment  extends BaseEntity{
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id" , nullable = false)

    private Student student;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id" , nullable = false)

    private Course course;

    private LocalDate enrollesAt = LocalDate.now();

    private Double grade;

    @Enumerated(EnumType.STRING)
    private EnrollmentStatus status = EnrollmentStatus.ENROLLED


    
}
