package com.school.service;

import com.school.dto.CreateTeacherRequest;
import com.school.dto.TeacherDTO;
import com.school.exception.DuplicateResourceException;
import com.school.exception.ResourceNotFoundException;
import com.school.model.Teacher;
import com.school.repository.PersonRepository;
import com.school.repository.StudentRepository;
import com.school.repository.TeacherRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@Transactional
public class TeacherService {

    private final TeacherRepository teacherRepository;
    private final PersonRepository personRepository;

    public TeacherService(TeacherRepository teacherPepository, PersonRepository personRepository) {
        this.teacherRepository = teacherPepository;
        this.personRepository = personRepository;

    }
    public List<TeacherDTO> getAllTeachers() {
        return  teacherRepository.findAll().stream().map(this::toDTO).toList();
    }
    public TeacherDTO getTeacherById(Long teacherId) {
        if(!teacherRepository.existsById(teacherId)){
            throw new ResourceNotFoundException("Teacher not found with id " + teacherId);
        }
        Teacher teacher = teacherRepository.findById(teacherId).orElseThrow(() -> new ResourceNotFoundException("Teacher not found with id " + teacherId));
        return toDTO(teacher);
    }
    public TeacherDTO createTeacher(CreateTeacherRequest teacherRequest) {
        if (personRepository.existsByEmail(teacherRequest.email())) {
            throw new DuplicateResourceException("Email already exists: " + teacherRequest.email());
        }

        Teacher teacher = new Teacher();
        teacher.setName(teacherRequest.name());
        teacher.setEmail(teacherRequest.email());
        teacher.setPassword(teacherRequest.password());
        teacher.setPhone(teacherRequest.phone());
        teacher.setAge(teacherRequest.age());
        teacher.setSubject(teacherRequest.subject());
        teacher.setSalary(teacherRequest.salary());

        Teacher saved = teacherRepository.save(teacher);
        return toDTO(saved)  ;
    }
    public TeacherDTO updateTeacher(Long teacherId, CreateTeacherRequest request) {
        Teacher teacher = teacherRepository.findById(teacherId)
                .orElseThrow(() -> new ResourceNotFoundException("Teacher not found with id " + teacherId));

        if (!teacher.getEmail().equals(request.email()) && personRepository.existsByEmail(request.email())) {
            throw new DuplicateResourceException("Email already exists: " + request.email());
        }

        teacher.setName(request.name());
        teacher.setEmail(request.email());
        teacher.setPassword(request.password());
        teacher.setPhone(request.phone());
        teacher.setAge(request.age());
        teacher.setSubject(request.subject());
        teacher.setSalary(request.salary());

        Teacher saved = teacherRepository.save(teacher);
        return toDTO(saved);
    }

    public void deleteTeacher(Long teacherId) {
        if(!teacherRepository.existsById(teacherId)){
            throw new ResourceNotFoundException("Teacher not found with id " + teacherId);
        }
        teacherRepository.deleteById(teacherId);
    }


    private TeacherDTO toDTO(Teacher teacher) {
        return new TeacherDTO(
                teacher.getId(),
                teacher.getName(),
                teacher.getEmail(),
                teacher.getPhone(),
                teacher.getSubject(),
                teacher.getSalary(),
                teacher.getTeacherRank()

        );
    }
}
