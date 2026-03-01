package com.studentams.backend.repository;

import com.studentams.backend.dto.AttendanceReportDTO;
import com.studentams.backend.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    // 🔹 Report Between Dates (Monthly / Yearly)
    @Query("""
        SELECT new com.studentams.backend.dto.AttendanceReportDTO(
            s.id,
            s.rollNo,
            s.name,
            SUM(CASE WHEN a.present = true THEN 1 ELSE 0 END),
            COUNT(a),
            CASE 
                WHEN COUNT(a) = 0 THEN 0
                ELSE (SUM(CASE WHEN a.present = true THEN 1 ELSE 0 END) * 100.0 / COUNT(a))
            END
        )
        FROM Attendance a
        JOIN a.student s
        WHERE a.date BETWEEN :startDate AND :endDate
        GROUP BY s.id, s.rollNo, s.name
    """)
    List<AttendanceReportDTO> getReportBetween(
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate
    );


    // 🔹 Overall Report (No Filter)
    @Query("""
        SELECT new com.studentams.backend.dto.AttendanceReportDTO(
            s.id,
            s.rollNo,
            s.name,
            SUM(CASE WHEN a.present = true THEN 1 ELSE 0 END),
            COUNT(a),
            CASE 
                WHEN COUNT(a) = 0 THEN 0
                ELSE (SUM(CASE WHEN a.present = true THEN 1 ELSE 0 END) * 100.0 / COUNT(a))
            END
        )
        FROM Attendance a
        JOIN a.student s
        GROUP BY s.id, s.rollNo, s.name
    """)
    List<AttendanceReportDTO> getOverallReport();
}