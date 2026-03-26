package com.school.model;

import jakarta.persistence.*;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Entity

@Table(name="students")

public class Student extends Person {
    @Column(nullable = false)
    private String major;
    @Column(precision = 3 , scale = 2)
    private BigDecimal gpa;
    private Integer year;
    @Enumerated(EnumType.STRING)
    private StudentStatus status = StudentStatus.ACTIVE;
    @OneToMany(mappedBy = "student" , cascade = CascadeType.ALL , orphanRemoval = true)
    private List<Enrollment> enrollments = new ArrayList<>();
    public Student() {}
    public Student(String name , String email , String major  , Integer year) {
        super(name, email);
        this.major = major;
        this.year = year;
    }
    @Override
    public String getRole(){
        return "Student";
    }
    public void addEnrollment(Enrollment enrollment){
        enrollments.add(enrollment);
        enrollment.setStudent(this);
    }
    public void removeEnrollment(Enrollment enrollment){
        enrollments.remove(enrollment);
        enrollment.setStudent(null);
    }

    public String getMajor() {
        return major;
    }

    public BigDecimal getGpa() {
        return gpa;
    }

    public Integer getYear() {
        return year;
    }

    public StudentStatus getStatus() {
        return status;
    }

    public List<Enrollment> getEnrollments() {
        return enrollments;
    }

    public void setMajor(String major) {
        this.major = major;
    }

    public void setGpa(BigDecimal gpa) {
        this.gpa = gpa;
    }

    public void setYear(Integer year) {
        this.year = year;
    }

    public void setStatus(StudentStatus status) {
        this.status = status;
    }

    public void setEnrollments(List<Enrollment> enrollments) {
        this.enrollments = enrollments;
    }
}
