package com.studentams.backend.service;

import com.studentams.backend.dto.AttendanceRequestDTO;
import com.studentams.backend.dto.AttendanceReportDTO;

import java.time.LocalDate;
import java.util.List;

public interface AttendanceService {

    void saveAttendance(AttendanceRequestDTO request);

    List<AttendanceReportDTO> getFilteredReport(
            LocalDate startDate,
            LocalDate endDate
    );
}