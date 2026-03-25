package com.school.service;

import com.school.dto.CreateStudentRequest;
import com.school.dto.StudentDTO;
import com.school.exception.ResourceNotFoundException;
import com.school.model.Student;
import com.school.repository.PersonRepository;
import com.school.repository.StudentRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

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
        return studentRepository.findAll().stream().map(this::toDTO).toList();
    }
    public StudentDTO getStudentById(Long studentId) {
        Student student = studentRepository.findById(studentId).orElseThrow(() -> new ResourceNotFoundException("Student not found with id " + studentId));
        return toDTO(student);
    }
    public StudentDTO createStudent(CreateStudentRequest createStudentRequest) {
        if(personRepository.existsByEmail(createStudentRequest.email())) {
            throw new ResourceNotFoundException("Student with email " + createStudentRequest.email() + " already exists");
        }
        Student student = new Student();

        student.setEmail(createStudentRequest.email());
        student.setPassword(createStudentRequest.password());
        student.setName(createStudentRequest.name());
        student.setPhone(createStudentRequest.phone());
        student.setMajor(createStudentRequest.major());
        student.setYear(createStudentRequest.year());
        student.setAge(createStudentRequest.age());

      Student save =   studentRepository.save(student);

      return toDTO(save);
    }

    public void deleteStudentById(Long studentId) {
        if(!studentRepository.existsById(studentId)) {
            throw new ResourceNotFoundException("Student with id " + studentId + " not found");
        }
        studentRepository.deleteById(studentId);
    }
    private StudentDTO toDTO(Student student) {
        return new  StudentDTO(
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
