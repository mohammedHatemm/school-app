package com.school.repository;

import com.school.model.Teacher;
import com.school.model.TeacherRank;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TeacherPepository  extends JpaRepository<Teacher,Long> {
    List<Teacher> findBySubject(String subject);

    List<Teacher> findByTeacherRank(TeacherRank teacherRank);


}
