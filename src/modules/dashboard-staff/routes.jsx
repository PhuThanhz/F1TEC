import { Routes, Route, Navigate } from "react-router-dom";
import Header from "../../components/Header";
import Sidebar from "../../components/Sidebar";
import MainContent from "../../components/MainContent";

function StaffOverview() {
  return <div className="p-6">👷 Dashboard Nhân viên</div>;
}
function TaskPage() {
  return <div className="p-6">Công việc được giao</div>;
}

export default function StaffRoutes() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <MainContent>
          <Routes>
            <Route path="/dashboard-staff" element={<StaffOverview />} />
            <Route path="/dashboard-staff/tasks" element={<TaskPage />} />
            <Route
              path="*"
              element={<Navigate to="/dashboard-staff" replace />}
            />
          </Routes>
        </MainContent>
      </div>
    </div>
  );
}
