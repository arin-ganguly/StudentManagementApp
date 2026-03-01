import { useEffect, useState } from "react";

export default function TakeAttendance() {
  const [students, setStudents] = useState([]);
  const [mode, setMode] = useState("ONLINE");
  const [date, setDate] = useState("");
  const [subject, setSubject] = useState("DBMS");
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // 🔥 Fetch Students
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/students");
        const data = await res.json();
        setStudents(data);
      } catch (error) {
        console.error("Error fetching students:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const markAttendance = (id, value) => {
    setAttendance((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  // 🔥 Save Attendance
  const handleSaveAttendance = async () => {
    setMessage("");

    if (!date) {
      setMessage("Please select a date.");
      return;
    }

    if (students.length === 0) {
      setMessage("No students available.");
      return;
    }

    // Convert attendance map to records array
    const records = students.map((s) => ({
      studentId: s.id,
      present: attendance[s.id] === true, // default false if not marked
    }));

    const payload = {
      date,
      subject,
      mode,
      records,
    };

    try {
      const response = await fetch(
        "http://localhost:8080/api/attendance",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.text();

      if (!response.ok) {
        throw new Error(data || "Failed to save attendance");
      }

      setMessage("Attendance saved successfully ✅");
      setAttendance({});
    } catch (error) {
      console.error("Error saving attendance:", error);
      setMessage(error.message);
    }
  };

  if (loading)
    return <p className="p-6 ml-64 mt-16">Loading students...</p>;

  return (
    <div className="p-6 ml-64 mt-16">
      <h2 className="text-2xl font-semibold mb-6">
        Take Attendance
      </h2>

      {/* Message */}
      {message && (
        <div className="mb-4 p-3 rounded bg-blue-100 text-blue-700">
          {message}
        </div>
      )}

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
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-2 w-full border rounded-lg p-2"
          />
        </div>

        {/* Subject */}
        <div>
          <label className="text-sm text-slate-500">
            Subject
          </label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="mt-2 w-full border rounded-lg p-2"
          >
            <option>DBMS</option>
            <option>OS</option>
            <option>CN</option>
            <option>AI</option>
          </select>
        </div>

        {/* Save */}
        <div className="flex items-end">
          <button
            onClick={handleSaveAttendance}
            className="w-full bg-primary text-white py-2 rounded-lg hover:bg-blue-700"
          >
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
                  {s.rollNo}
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