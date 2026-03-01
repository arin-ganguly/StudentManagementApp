import React, { useEffect, useState } from "react";

export default function StudentTable() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/api/students")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="bg-white p-6 rounded-xl shadow mt-6">
      <h3 className="font-semibold text-lg mb-4">
        Student List
      </h3>

      <table className="w-full border-collapse">
        <thead>
          <tr className="text-left text-slate-500 border-b">
            <th className="py-2">ID</th>
            <th>Roll No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Created At</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s.id} className="border-b hover:bg-slate-50">
              <td className="py-3">{s.id}</td>
              <td>{s.rollNo}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td
                className={`font-semibold ${
                  s.status === "ACTIVE"
                    ? "text-green-600"
                    : "text-red-500"
                }`}
              >
                {s.status}
              </td>
              <td>
                {new Date(s.createdAt).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}