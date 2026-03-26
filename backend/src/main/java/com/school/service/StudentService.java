package com.school.service;

import com.school.dto.CreateStudentRequest;
import com.school.dto.StudentDTO;
import com.school.exception.DuplicateResourceException;
import com.school.exception.ResourceNotFoundException;
import com.school.model.Student;
import com.school.repository.PersonRepository;
import com.school.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class StudentService {

    private final StudentRepository studentRepository;
    private final PersonRepository personRepository;

    public StudentService(StudentRepository studentRepository, PersonRepository personRepository) {
        this.studentRepository = studentRepository;
        this.personRepository = personRepository;
    }

    public List<StudentDTO> getAllStudents() {
        return studentRepository.findAll().stream()
                .map(this::toDTO)
                .toList();
    }

    public StudentDTO getStudentById(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student", id));
        return toDTO(student);
    }

    public StudentDTO createStudent(CreateStudentRequest request) {
        if (personRepository.existsByEmail(request.email())) {
            throw new DuplicateResourceException("Email already exists: " + request.email());
        }

        Student student = new Student();
        student.setName(request.name());
        student.setEmail(request.email());
        student.setPassword(request.password()); // Should be encrypted!
        student.setPhone(request.phone());
        student.setAge(request.age());
        student.setMajor(request.major());
        student.setYear(request.year());

        Student saved = studentRepository.save(student);
        return toDTO(saved);
    }

    public StudentDTO updateStudent(Long id, CreateStudentRequest request) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student", id));

        student.setName(request.name());
        student.setPhone(request.phone());
        student.setAge(request.age());
        student.setMajor(request.major());
        student.setYear(request.year());

        Student saved = studentRepository.save(student);
        return toDTO(saved);
    }

    public void deleteStudent(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Student", id);
        }
        studentRepository.deleteById(id);
    }

    private StudentDTO toDTO(Student student) {
        return new StudentDTO(
                student.getId(),
                student.getName(),
                student.getEmail(),
                student.getPhone(),
                student.getAge(),
                student.getMajor(),
                student.getGpa(),
                student.getYear(),
                student.getStatus()
        );
    }
}