package com.school.repository;

import com.school.model.Course;
import jakarta.validation.constraints.AssertTrue;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CourseRepository extends JpaRepository<Course,Long> {
    Optional<Course> findByCode(String code);
    List<Course> findByTeacherId(Long teacherId);
    boolean existsByCode(String code);

}
