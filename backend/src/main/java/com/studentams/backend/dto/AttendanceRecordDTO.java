package com.studentams.backend.dto;

import lombok.Data;

@Data
public class AttendanceRecordDTO {
    private Long studentId;
    private Boolean present;
}