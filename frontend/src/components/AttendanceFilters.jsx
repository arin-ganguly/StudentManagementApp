import { useState } from "react";

export default function AttendanceFilters({ onApply }) {
  const [month, setMonth] = useState("");
  const [semester, setSemester] = useState("");
  const [year, setYear] = useState("");

  const applyFilters = () => {
    onApply({ month, semester, year });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow mb-6">
      <div className="grid grid-cols-4 gap-4">
        {/* Month */}
        <div>
          <label className="text-sm text-slate-500">
            Month
          </label>
          <select
            className="mt-2 w-full border rounded-lg p-2"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          >
            <option value="">All</option>
            <option>January</option>
            <option>February</option>
            <option>March</option>
            <option>April</option>
            <option>May</option>
            <option>June</option>
          </select>
        </div>

        {/* Semester */}
        <div>
          <label className="text-sm text-slate-500">
            Semester
          </label>
          <select
            className="mt-2 w-full border rounded-lg p-2"
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
          >
            <option value="">All</option>
            <option>Semester 1</option>
            <option>Semester 2</option>
          </select>
        </div>

        {/* Year */}
        <div>
          <label className="text-sm text-slate-500">
            Year
          </label>
          <select
            className="mt-2 w-full border rounded-lg p-2"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          >
            <option value="">All</option>
            <option>2024</option>
            <option>2025</option>
            <option>2026</option>
          </select>
        </div>

        {/* Apply */}
        <div className="flex items-end">
          <button
            onClick={applyFilters}
            className="w-full bg-primary text-white py-2 rounded-lg hover:bg-blue-700"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}
