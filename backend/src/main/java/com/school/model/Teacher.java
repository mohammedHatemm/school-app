package com.school.model;


import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "teachers")
public class Teacher extends Person {

    @Column(nullable = false)
    private String subject;
    private Double salary;
    @Enumerated(EnumType.STRING)
    private TeacherRank  teacherRank = TeacherRank.LECTURER;
    @OneToMany(mappedBy = "teacher" , cascade = CascadeType.ALL)
    private List<Course> courses =  new ArrayList<>();
    public Teacher() {}
    public Teacher(String name , String email , String subject) {
        super(name, email);
        this.subject = subject;
    }
    @Override
    public String getRole(){
        return "Teacher";
    }
    public void addCourse(Course course){
        courses.add(course);
        course.setTeacher(this);
    }
    public void removeCourse(Course course){
        courses.remove(course);
        course.setTeacher(null);


    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public Double getSalary() {
        return salary;
    }

    public void setSalary(Double salary) {
        this.salary = salary;
    }

    public TeacherRank getTeacherRank() {
        return teacherRank;
    }

    public void setTeacherRank(TeacherRank teacherRank) {
        this.teacherRank = teacherRank;
    }

    public List<Course> getCourses() {
        return courses;
    }

    public void setCourses(List<Course> courses) {
        this.courses = courses;
    }
}
