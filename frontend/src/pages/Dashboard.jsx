import StatCard from "../components/StatCard";
import AttendanceCharts from "../components/AttendanceCharts";
import StudentTable from "../components/StudentTable";
import AttendanceFilters from "../components/AttendanceFilters";

export default function Dashboard() {

  // 👇 ADD THIS HERE (inside component, before return)
  const handleFilters = (filters) => {
    console.log("Applied filters:", filters);
  };

  return (
    <div className="p-6 ml-64 mt-16">
      <h2 className="text-2xl font-semibold mb-6">
        Dashboard
      </h2>

      {/* Filters */}
      <AttendanceFilters onApply={handleFilters} />

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6">
        <StatCard
          title="Total Students"
          value="120"
          subtitle="Active"
          gradient="bg-gradient-to-r from-blue-500 to-blue-700"
        />
        <StatCard
          title="Online Attendance"
          value="45"
          subtitle="Today"
          gradient="bg-gradient-to-r from-purple-500 to-indigo-600"
        />
        <StatCard
          title="Offline Attendance"
          value="30"
          subtitle="Today"
          gradient="bg-gradient-to-r from-green-500 to-emerald-600"
        />
        <StatCard
          title="Monthly Attendance"
          value="92%"
          subtitle="This Month"
          gradient="bg-gradient-to-r from-orange-500 to-red-500"
        />
      </div>

      {/* Charts */}
      <AttendanceCharts />

      {/* Student Table */}
      <StudentTable />
    </div>
  );
}
