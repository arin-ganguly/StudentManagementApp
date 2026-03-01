package com.studentams.backend.controller;

import com.studentams.backend.dto.AttendanceRequestDTO;
import com.studentams.backend.dto.AttendanceReportDTO;
import com.studentams.backend.service.AttendanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class AttendanceController {

    private final AttendanceService attendanceService;

    @PostMapping
    public String saveAttendance(@RequestBody AttendanceRequestDTO request) {
        attendanceService.saveAttendance(request);
        return "Attendance saved successfully";
    }

    @GetMapping("/report")
    public List<AttendanceReportDTO> getReport(
            @RequestParam(required = false) String startDate,
            @RequestParam(required = false) String endDate
    ) {

        LocalDate start = (startDate != null && !startDate.isEmpty())
                ? LocalDate.parse(startDate)
                : null;

        LocalDate end = (endDate != null && !endDate.isEmpty())
                ? LocalDate.parse(endDate)
                : null;

        return attendanceService.getFilteredReport(start, end);
    }
}