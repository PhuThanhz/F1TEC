import { Routes, Route, Navigate } from "react-router-dom";
import CommonLayout from "../../layouts/CommonLayout";

// ==================== DASHBOARD ====================
import OverviewPage from "./pages/OverviewPage";

// ==================== COMPANY ====================
import CompanyOverviewPage from "../company/overview/pages/CompanyOverviewPage";
import CompanyStrategyPage from "../company/strategy/pages/CompanyStrategyPage";
import CompanyGoalsPage from "../company/goals/pages/CompanyGoalsPage";

// ==================== DEPARTMENT ====================
// Danh sách phòng ban
import DepartmentListPage from "../department/list/pages/DepartmentListPage";

// Phân tích & chiến lược phòng ban
import DepartmentSwotPage from "../department/analysis/swot/pages/DepartmentSwotPage";
import DepartmentStrategyPage from "../department/analysis/strategy/pages/DepartmentStrategyPage";
import DepartmentGoalsPage from "../department/analysis/goals/pages/DepartmentGoalsPage";

// Nhân sự phòng ban
import DepartmentMembersPage from "../department/people/members/pages/DepartmentMembersPage";
import IndividualGoalsPage from "../department/people/personal-goals/pages/IndividualGoalsPage";

// ==================== REPORT ====================
import ReportsOverviewPage from "../report/overview/pages/ReportsOverviewPage";
import ReportsAnalyticsPage from "../report/analytics/pages/ReportsAnalyticsPage";
import ReportsPerformancePage from "../report/performance/pages/ReportsPerformancePage";
import ReportsStrategyPage from "../report/strategy/pages/ReportsStrategyPage";



export default function AdminRoutes() {
  return (
    <CommonLayout>
      <Routes>
        {/* ================= DASHBOARD ================= */}
        <Route path="/dashboard/overview" element={<OverviewPage />} />

        {/* ================= COMPANY ================= */}
        <Route path="/company/overview" element={<CompanyOverviewPage />} />
        <Route path="/company/strategy" element={<CompanyStrategyPage />} />
        <Route path="/company/goals" element={<CompanyGoalsPage />} />

        {/* ================= DEPARTMENT ================= */}
        <Route path="/department/list" element={<DepartmentListPage />} />

        {/* ---- Phân tích & Chiến lược ---- */}
        <Route path="/department/analysis/swot" element={<DepartmentSwotPage />} />
        <Route
          path="/department/analysis/strategy"
          element={<DepartmentStrategyPage />}
        />
        <Route
          path="/department/analysis/goals"
          element={<DepartmentGoalsPage />}
        />

        {/* ---- Nhân sự phòng ban ---- */}
        <Route
          path="/department/people/members"
          element={<DepartmentMembersPage />}
        />
        <Route
          path="/department/people/personal-goals"
          element={<IndividualGoalsPage />}
        />

        {/* ================= REPORT ================= */}
        <Route path="/report/overview" element={<ReportsOverviewPage />} />
        <Route path="/report/analytics" element={<ReportsAnalyticsPage />} />
        <Route path="/report/performance" element={<ReportsPerformancePage />} />
        <Route path="/report/strategy" element={<ReportsStrategyPage />} />


        {/* ================= FALLBACK ================= */}
        <Route
          path="*"
          element={<Navigate to="/dashboard/overview" replace />}
        />
      </Routes>
    </CommonLayout>
  );
}
