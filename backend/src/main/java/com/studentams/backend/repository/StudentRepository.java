package com.studentams.backend.repository;

import com.studentams.backend.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {

    Optional<Student> findByRollNo(String rollNo);

    Optional<Student> findByEmail(String email);
    boolean existsByRollNo(String rollNo);
    boolean existsByEmail(String email);

}
