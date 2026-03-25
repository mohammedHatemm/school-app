package com.school.model;


import jakarta.persistence.*;

@Entity
@Table(name = "teachers")
public class Teacher extends Person {

    @Column(nullable = false)
    private String subject;
    private Double salary;
    @Enumerated(EnumType.STRING)
    private TeacherRank  teacherRank = TeacherRank.LEACTURER;



}
