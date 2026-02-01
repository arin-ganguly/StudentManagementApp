import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const pieData = [
  { name: "Present", value: 75 },
  { name: "Absent", value: 25 },
];

const barData = [
  { month: "Jan", present: 60 },
  { month: "Feb", present: 70 },
  { month: "Mar", present: 65 },
  { month: "Apr", present: 80 },
  { month: "May", present: 75 },
];

export default function AttendanceCharts() {
  return (
    <div className="grid grid-cols-2 gap-6 mt-6">
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-semibold mb-4">
          Attendance Overview
        </h3>

        <PieChart width={250} height={250}>
          <Pie data={pieData} dataKey="value" innerRadius={60}>
            <Cell fill="#2563eb" />
            <Cell fill="#f97316" />
          </Pie>
          <Tooltip />
        </PieChart>
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-semibold mb-4">
          Monthly Attendance
        </h3>

        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={barData}>
            <XAxis dataKey="month" />
            <Tooltip />
            <Bar dataKey="present" fill="#2563eb" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
