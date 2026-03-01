package com.studentams.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AttendanceReportDTO {

    private Long studentId;
    private String rollNo;
    private String name;
    private Long present;
    private Long total;
    private Double percentage;
}