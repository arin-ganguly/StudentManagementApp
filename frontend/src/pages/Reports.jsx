import AttendanceFilters from "../components/AttendanceFilters";

const reportData = [
  {
    roll: "CSE101",
    name: "Arjun Mehta",
    present: 22,
    total: 25,
  },
  {
    roll: "CSE102",
    name: "Neha Sharma",
    present: 20,
    total: 25,
  },
  {
    roll: "CSE103",
    name: "Rohit Das",
    present: 18,
    total: 25,
  },
];

export default function Reports() {
  const handleFilters = (filters) => {
    console.log("Report filters:", filters);
  };

  return (
    <div className="p-6 ml-64 mt-16">
      <h2 className="text-2xl font-semibold mb-6">
        Attendance Reports
      </h2>

      {/* Filters */}
      <AttendanceFilters onApply={handleFilters} />

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <SummaryCard title="Total Students" value="120" />
        <SummaryCard title="Average Attendance" value="86%" />
        <SummaryCard title="Defaulters" value="12" />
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
              const percent = Math.round(
                (r.present / r.total) * 100
              );

              return (
                <tr
                  key={r.roll}
                  className="border-b hover:bg-slate-50"
                >
                  <td className="py-3">{r.roll}</td>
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
      </div>
    </div>
  );
}

/* 🔹 Local summary card component */
function SummaryCard({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="text-2xl font-bold mt-1">{value}</p>
    </div>
  );
}
