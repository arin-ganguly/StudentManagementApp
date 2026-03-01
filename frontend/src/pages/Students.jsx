import React, { useEffect, useState } from "react";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const [formData, setFormData] = useState({
    rollNo: "",
    name: "",
    email: "",
    status: "ACTIVE",
  });

  // 🔥 Fetch Students
  const fetchStudents = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/students");
      const data = await res.json();
      setStudents(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching students:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // 🔥 Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 🔥 Open Add Modal
  const openAddModal = () => {
    setIsEdit(false);
    setErrorMessage("");
    setFormData({
      rollNo: "",
      name: "",
      email: "",
      status: "ACTIVE",
    });
    setShowModal(true);
  };

  // 🔥 Open Edit Modal
  const openEditModal = (student) => {
    setIsEdit(true);
    setErrorMessage("");
    setCurrentId(student.id);
    setFormData({
      rollNo: student.rollNo,
      name: student.name,
      email: student.email,
      status: student.status,
    });
    setShowModal(true);
  };

  // 🔥 Save (Add or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    try {
      const response = await fetch(
        isEdit
          ? `http://localhost:8080/api/students/${currentId}`
          : "http://localhost:8080/api/students",
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        // 🔥 RuntimeException (duplicate, not found etc.)
        if (data.error) {
          throw new Error(data.error);
        }

        // 🔥 Validation errors (MethodArgumentNotValidException)
        const validationMessage = Object.values(data).join(", ");
        throw new Error(validationMessage);
      }

      setShowModal(false);
      fetchStudents();
    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  // 🔥 Delete Student
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?"))
      return;

    try {
      await fetch(`http://localhost:8080/api/students/${id}`, {
        method: "DELETE",
      });

      fetchStudents();
    } catch (error) {
      console.error("Error deleting student:", error);
    }
  };

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="p-6 ml-64 mt-16">Loading...</p>;

  return (
    <div className="p-6 ml-64 mt-16">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Students</h2>

        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Search student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg px-4 py-2 w-64"
          />

          <button
            onClick={openAddModal}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            + Add Student
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white p-6 rounded-xl shadow">
        <table className="w-full">
          <thead>
            <tr className="text-left text-slate-500 border-b">
              <th className="py-2">Roll No</th>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map((s) => (
              <tr key={s.id} className="border-b hover:bg-slate-50">
                <td className="py-3">{s.rollNo}</td>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      s.status === "ACTIVE"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {s.status}
                  </span>
                </td>
                <td className="flex gap-3 py-3">
                  <button
                    onClick={() => openEditModal(s)}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(s.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-96">
            <h3 className="text-lg font-semibold mb-4">
              {isEdit ? "Edit Student" : "Add New Student"}
            </h3>

            {/* 🔥 Error Message */}
            {errorMessage && (
              <div className="bg-red-100 text-red-700 p-2 rounded mb-3 text-sm">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="rollNo"
                placeholder="Roll No"
                value={formData.rollNo}
                onChange={handleChange}
                required
                className="w-full border rounded-lg px-3 py-2"
              />

              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border rounded-lg px-3 py-2"
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border rounded-lg px-3 py-2"
              />

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2"
              >
                <option value="ACTIVE">ACTIVE</option>
                <option value="INACTIVE">INACTIVE</option>
              </select>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-300 rounded-lg"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                >
                  {isEdit ? "Update" : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}