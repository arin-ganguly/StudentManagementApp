package com.studentams.backend.service;

import com.studentams.backend.entity.Student;

import java.util.List;

public interface StudentService {

    List<Student> getAllStudents();

    Student createStudent(Student student);
}
