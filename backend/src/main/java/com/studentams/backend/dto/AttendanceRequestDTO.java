package com.studentams.backend.dto;

import lombok.Data;
import java.time.LocalDate;
import java.util.List;

@Data
public class AttendanceRequestDTO {

    private LocalDate date;
    private String subject;
    private String mode;
    private List<AttendanceRecordDTO> records;
}