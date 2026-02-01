import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import TakeAttendance from "./pages/TakeAttendance";
import Students from "./pages/Students";
import Reports from "./pages/Reports";


export default function App() {
  return (
    <BrowserRouter>
      <Sidebar />
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/attendance" element={<TakeAttendance />} />
        <Route path="/students" element={<Students />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </BrowserRouter>
  );
}
