import { useState } from "react";

const students = [
  { id: 1, roll: "CSE101", name: "Arjun Mehta" },
  { id: 2, roll: "CSE102", name: "Neha Sharma" },
  { id: 3, roll: "CSE103", name: "Rohit Das" },
  { id: 4, roll: "CSE104", name: "Ananya Roy" },
];

export default function TakeAttendance() {
  const [mode, setMode] = useState("ONLINE");
  const [attendance, setAttendance] = useState({});

  const markAttendance = (id, value) => {
    setAttendance({ ...attendance, [id]: value });
  };

  return (
    <div className="p-6 ml-64 mt-16">
      <h2 className="text-2xl font-semibold mb-6">
        Take Attendance
      </h2>

      {/* Controls */}
      <div className="bg-white p-6 rounded-xl shadow mb-6 grid grid-cols-4 gap-4">
        {/* Mode */}
        <div>
          <label className="text-sm text-slate-500">
            Class Mode
          </label>
          <div className="flex gap-2 mt-2">
            <button
              onClick={() => setMode("ONLINE")}
              className={`px-4 py-2 rounded-lg ${
                mode === "ONLINE"
                  ? "bg-primary text-white"
                  : "bg-slate-100"
              }`}
            >
              Online
            </button>
            <button
              onClick={() => setMode("OFFLINE")}
              className={`px-4 py-2 rounded-lg ${
                mode === "OFFLINE"
                  ? "bg-primary text-white"
                  : "bg-slate-100"
              }`}
            >
              Offline
            </button>
          </div>
        </div>

        {/* Date */}
        <div>
          <label className="text-sm text-slate-500">
            Date
          </label>
          <input
            type="date"
            className="mt-2 w-full border rounded-lg p-2"
          />
        </div>

        {/* Subject */}
        <div>
          <label className="text-sm text-slate-500">
            Subject
          </label>
          <select className="mt-2 w-full border rounded-lg p-2">
            <option>DBMS</option>
            <option>OS</option>
            <option>CN</option>
            <option>AI</option>
          </select>
        </div>

        {/* Save */}
        <div className="flex items-end">
          <button className="w-full bg-primary text-white py-2 rounded-lg hover:bg-blue-700">
            Save Attendance
          </button>
        </div>
      </div>

      {/* Student List */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-semibold mb-4">
          Student List
        </h3>

        <div className="space-y-3">
          {students.map((s) => (
            <div
              key={s.id}
              className="flex justify-between items-center border p-4 rounded-lg"
            >
              <div>
                <p className="font-medium">{s.name}</p>
                <p className="text-sm text-slate-500">
                  {s.roll}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => markAttendance(s.id, true)}
                  className={`px-4 py-2 rounded-lg ${
                    attendance[s.id] === true
                      ? "bg-green-500 text-white"
                      : "bg-slate-100"
                  }`}
                >
                  Present
                </button>
                <button
                  onClick={() => markAttendance(s.id, false)}
                  className={`px-4 py-2 rounded-lg ${
                    attendance[s.id] === false
                      ? "bg-red-500 text-white"
                      : "bg-slate-100"
                  }`}
                >
                  Absent
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
