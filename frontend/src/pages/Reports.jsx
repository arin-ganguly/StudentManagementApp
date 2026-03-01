import { useEffect, useState } from "react";
import AttendanceFilters from "../components/AttendanceFilters";

export default function Reports() {
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchReport = async (filters = null) => {
    setLoading(true);
    setError("");

    let url = "http://localhost:8080/api/attendance/report";

    if (filters) {
      if (filters.type === "MONTHLY") {
        const start = `${filters.year}-${filters.month}-01`;

        const end = new Date(
          filters.year,
          Number(filters.month),
          0
        )
          .toISOString()
          .split("T")[0];

        url += `?startDate=${start}&endDate=${end}`;
      }

      if (filters.type === "YEARLY") {
        url += `?startDate=${filters.year}-01-01&endDate=${filters.year}-12-31`;
      }
    }

    try {
      const res = await fetch(url);
      const data = await res.json();

      if (!res.ok) {
        console.error("Backend error:", data);
        setError(data.error || "Failed to fetch report");
        setReportData([]);
        return;
      }

      if (!Array.isArray(data)) {
        setReportData([]);
        return;
      }

      setReportData(data);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Something went wrong while fetching report.");
      setReportData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport(); // initial load (overall)
  }, []);

  const totalStudents = reportData.length;

  const averageAttendance =
    totalStudents > 0
      ? Math.round(
          reportData.reduce((sum, r) => sum + r.percentage, 0) /
            totalStudents
        )
      : 0;

  const defaulters = reportData.filter(
    (r) => r.percentage < 75
  ).length;

  return (
    <div className="p-6 ml-64 mt-16">
      <h2 className="text-2xl font-semibold mb-6">
        Attendance Reports
      </h2>

      {/* Filters */}
      <AttendanceFilters onApply={fetchReport} />

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 rounded bg-red-100 text-red-700">
          {error}
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <SummaryCard
          title="Total Students"
          value={totalStudents}
        />
        <SummaryCard
          title="Average Attendance"
          value={`${averageAttendance}%`}
        />
        <SummaryCard
          title="Defaulters"
          value={defaulters}
        />
      </div>

      {/* Report Table */}
      <div className="bg-white p-6 rounded-xl shadow">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold">
            Attendance Report
          </h3>

          <div className="flex gap-2">
            <button className="px-4 py-2 border rounded-lg">
              Export PDF
            </button>
            <button className="px-4 py-2 border rounded-lg">
              Export Excel
            </button>
          </div>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="text-left text-slate-500 border-b">
                <th className="py-2">Roll No</th>
                <th>Name</th>
                <th>Present</th>
                <th>Total</th>
                <th>Percentage</th>
              </tr>
            </thead>

            <tbody>
              {reportData.map((r) => {
                const percent = Math.round(r.percentage);

                return (
                  <tr
                    key={r.studentId}
                    className="border-b hover:bg-slate-50"
                  >
                    <td className="py-3">{r.rollNo}</td>
                    <td>{r.name}</td>
                    <td>{r.present}</td>
                    <td>{r.total}</td>
                    <td
                      className={`font-semibold ${
                        percent >= 75
                          ? "text-green-600"
                          : "text-red-500"
                      }`}
                    >
                      {percent}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

/* 🔹 Summary Card */
function SummaryCard({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="text-2xl font-bold mt-1">{value}</p>
    </div>
  );
}