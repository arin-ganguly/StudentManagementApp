const students = [
  {
    roll: "CSE101",
    name: "Arjun Mehta",
    attended: 22,
    total: 25,
  },
  {
    roll: "CSE102",
    name: "Neha Sharma",
    attended: 20,
    total: 25,
  },
  {
    roll: "CSE103",
    name: "Rohit Das",
    attended: 18,
    total: 25,
  },
];

export default function StudentTable() {
  return (
    <div className="bg-white p-6 rounded-xl shadow mt-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-lg">
          Student Attendance Report
        </h3>

        <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700">
          Download Report
        </button>
      </div>

      <table className="w-full border-collapse">
        <thead>
          <tr className="text-left text-slate-500 border-b">
            <th className="py-2">Roll No</th>
            <th>Name</th>
            <th>Attended</th>
            <th>Total Classes</th>
            <th>Percentage</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => {
            const percent = Math.round(
              (s.attended / s.total) * 100
            );

            return (
              <tr
                key={s.roll}
                className="border-b hover:bg-slate-50"
              >
                <td className="py-3">{s.roll}</td>
                <td>{s.name}</td>
                <td>{s.attended}</td>
                <td>{s.total}</td>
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
  );
}
