package com.studentams.backend.service;

import com.studentams.backend.dto.AttendanceRequestDTO;
import com.studentams.backend.dto.AttendanceRecordDTO;
import com.studentams.backend.dto.AttendanceReportDTO;
import com.studentams.backend.entity.Attendance;
import com.studentams.backend.entity.Student;
import com.studentams.backend.repository.AttendanceRepository;
import com.studentams.backend.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AttendanceServiceImpl implements AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final StudentRepository studentRepository;

    // 🔹 Save Attendance
    @Override
    public void saveAttendance(AttendanceRequestDTO request) {

        for (AttendanceRecordDTO record : request.getRecords()) {

            Student student = studentRepository.findById(record.getStudentId())
                    .orElseThrow(() -> new RuntimeException("Student not found"));

            Attendance attendance = Attendance.builder()
                    .date(request.getDate())
                    .subject(request.getSubject())
                    .mode(request.getMode())
                    .present(record.getPresent())
                    .student(student)
                    .build();

            attendanceRepository.save(attendance);
        }
    }

    // 🔹 Get Report (Overall / Filtered)
    @Override
    public List<AttendanceReportDTO> getFilteredReport(
            LocalDate startDate,
            LocalDate endDate
    ) {

        if (startDate != null && endDate != null) {
            return attendanceRepository.getReportBetween(startDate, endDate);
        }

        return attendanceRepository.getOverallReport();
    }
}