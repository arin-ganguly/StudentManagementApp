package com.studentams.backend.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Attendance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate date;

    private String subject;

    private String mode;

    private Boolean present;

    @ManyToOne
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;
}