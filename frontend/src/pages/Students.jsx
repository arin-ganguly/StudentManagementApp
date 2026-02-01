const students = [
  {
    id: 1,
    roll: "CSE101",
    name: "Arjun Mehta",
    email: "arjun@college.edu",
    status: "Active",
  },
  {
    id: 2,
    roll: "CSE102",
    name: "Neha Sharma",
    email: "neha@college.edu",
    status: "Active",
  },
  {
    id: 3,
    roll: "CSE103",
    name: "Rohit Das",
    email: "rohit@college.edu",
    status: "Inactive",
  },
];

export default function Students() {
  return (
    <div className="p-6 ml-64 mt-16">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Students</h2>

        <input
          type="text"
          placeholder="Search student..."
          className="border rounded-lg px-4 py-2 w-64"
        />
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <table className="w-full">
          <thead>
            <tr className="text-left text-slate-500 border-b">
              <th className="py-2">Roll No</th>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((s) => (
              <tr
                key={s.id}
                className="border-b hover:bg-slate-50"
              >
                <td className="py-3">{s.roll}</td>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      s.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {s.status}
                  </span>
                </td>
                <td>
                  <button className="text-primary hover:underline">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
