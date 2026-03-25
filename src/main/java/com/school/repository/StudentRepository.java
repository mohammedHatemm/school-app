package com.school.repository;

import com.school.model.Student;
import com.school.model.StudentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentRepository  extends JpaRepository<Student,Long> {
    List<Student> findByMajor(String major);
    List<Student> findByStatus(StudentStatus status);
    List<Student> findByYear(Integer year);

    @Query("SELECT s FROM Student s WHERE s.gpa >= :minGpa")
    List<Student> findByMinGpa(Double minGpa);
}
