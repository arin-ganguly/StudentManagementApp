import { useState } from "react";

export default function AttendanceFilters({ onApply }) {
  const [type, setType] = useState("MONTHLY");
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(
    String(new Date().getMonth() + 1).padStart(2, "0")
  );

  const handleApply = () => {
    onApply({ type, year, month });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow mb-6 grid grid-cols-4 gap-4">
      {/* Filter Type */}
      <div>
        <label className="text-sm text-slate-500">
          Report Type
        </label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="mt-2 w-full border rounded-lg p-2"
        >
          <option value="MONTHLY">Monthly</option>
          <option value="YEARLY">Yearly</option>
        </select>
      </div>

      {/* Year */}
      <div>
        <label className="text-sm text-slate-500">
          Year
        </label>
        <input
          type="number"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="mt-2 w-full border rounded-lg p-2"
        />
      </div>

      {/* Month (Only if Monthly) */}
      {type === "MONTHLY" && (
        <div>
          <label className="text-sm text-slate-500">
            Month
          </label>
          <select
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="mt-2 w-full border rounded-lg p-2"
          >
            {Array.from({ length: 12 }, (_, i) => {
              const m = String(i + 1).padStart(2, "0");
              return (
                <option key={m} value={m}>
                  {m}
                </option>
              );
            })}
          </select>
        </div>
      )}

      {/* Apply Button */}
      <div className="flex items-end">
        <button
          onClick={handleApply}
          className="w-full bg-blue-600 text-white py-2 rounded-lg"
        >
          Apply
        </button>
      </div>
    </div>
  );
}