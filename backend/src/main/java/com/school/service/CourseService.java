package com.school.service;

import com.school.dto.CourseDTO;
import com.school.dto.TeacherDTO;
import com.school.dto.CreateCourseRequest;
import com.school.exception.DuplicateResourceException;
import com.school.exception.ResourceNotFoundException;
import com.school.model.Course;
import com.school.model.Teacher;
import com.school.repository.CourseRepository;
import com.school.repository.TeacherRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@Transactional
public class CourseService {

    private final CourseRepository courseRepository;
    private final TeacherRepository teacherRepository;

    public CourseService(CourseRepository courseRepository , TeacherRepository teacherRepository){
        this.courseRepository = courseRepository;
        this.teacherRepository = teacherRepository;
    }
    public List<CourseDTO> getAllCourses() {
        return courseRepository.findAll().stream()
                .map(this::toDTO)
                .toList();
    }
    public CourseDTO getCourseById(Long id) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course", id));
        return toDTO(course);
    }

    public CourseDTO getCourseByCode(String code) {
        Course course = courseRepository.findByCode(code)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with code: " + code));
        return toDTO(course);
    }

    public List<CourseDTO> getCoursesByTeacher(Long teacherId) {
        if (!teacherRepository.existsById(teacherId)) {
            throw new ResourceNotFoundException("Teacher", teacherId);
        }
        return courseRepository.findByTeacherId(teacherId).stream()
                .map(this::toDTO)
                .toList();
    }

    public CourseDTO createCourse(CreateCourseRequest CourseRequest){
        if (courseRepository.existsByCode(CourseRequest.code())) {
            throw new DuplicateResourceException("Course code already exists: " + CourseRequest.code());
        }

        Course course = new Course();
        course.setName(CourseRequest.name());
        course.setCode(CourseRequest.code());
        course.setDescription(CourseRequest.description());
        course.setCredits(CourseRequest.credits());

        if (CourseRequest.maxStudents() != null) {
            course.setMaxStudents(CourseRequest.maxStudents());
        }

        if (CourseRequest.teacherId() != null) {
            Teacher teacher = teacherRepository.findById(CourseRequest.teacherId())
                    .orElseThrow(() -> new ResourceNotFoundException("Teacher", CourseRequest.teacherId()));
            course.setTeacher(teacher);
        }

        Course saved = courseRepository.save(course);
        return toDTO(saved);
    }

    public CourseDTO updateCourse(Long id, CreateCourseRequest request) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course", id));

        if (!course.getCode().equals(request.code()) && courseRepository.existsByCode(request.code())) {
            throw new DuplicateResourceException("Course code already exists: " + request.code());
        }

        course.setName(request.name());
        course.setCode(request.code());
        course.setDescription(request.description());
        course.setCredits(request.credits());

        if (request.maxStudents() != null) {
            course.setMaxStudents(request.maxStudents());
        }

        if (request.teacherId() != null) {
            Teacher teacher = teacherRepository.findById(request.teacherId())
                    .orElseThrow(() -> new ResourceNotFoundException("Teacher", request.teacherId()));
            course.setTeacher(teacher);
        } else {
            course.setTeacher(null);
        }

        Course saved = courseRepository.save(course);
        return toDTO(saved);
    }

    public void deleteCourse(Long id) {
        if (!courseRepository.existsById(id)) {
            throw new ResourceNotFoundException("Course", id);
        }
        courseRepository.deleteById(id);
    }


    private CourseDTO  toDTO(Course course){
        return new CourseDTO(
                course.getId(),
                course.getName(),
                course.getCode(),
                course.getDescription(),
                course.getCredits(),
                course.getMaxStudents(),
                course.getTeacher() != null ? course.getTeacher().getId() : null,
                course.getTeacher() != null ? course.getTeacher().getName() : null,
                course.getEnrollments().size()

        );
    }

}
