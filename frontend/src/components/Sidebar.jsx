import { NavLink } from "react-router-dom";
import {
  FaChartPie,
  FaClipboardList,
  FaUserGraduate,
} from "react-icons/fa";

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-white shadow-lg fixed">
      <div className="p-6 text-2xl font-bold text-primary">
        Student AMS
      </div>

      <nav className="px-4 space-y-2">
        <NavItem to="/dashboard" icon={<FaChartPie />} text="Dashboard" />
        <NavItem to="/attendance" icon={<FaClipboardList />} text="Take Attendance" />
        <NavItem to="/students" icon={<FaUserGraduate />} text="Students" />
        <NavItem to="/reports" icon={<FaClipboardList />} text="Reports" />
      </nav>
    </aside>
  );
}

function NavItem({ to, icon, text }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 p-3 rounded-lg cursor-pointer
        ${isActive ? "bg-blue-50 text-primary" : "hover:bg-slate-100"}`
      }
    >
      <span className="text-lg">{icon}</span>
      <span className="font-medium">{text}</span>
    </NavLink>
  );
}
