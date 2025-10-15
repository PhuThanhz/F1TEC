import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Auth pages
import LoginPage from "./modules/auth/LoginPage";
import LogoutPage from "./modules/auth/LogoutPage";

// Dashboard routes cho từng role
import AdminRoutes from "./modules/dashboard-admin/routes";
import SupplierRoutes from "./modules/dashboard-suppiler/routes";
import DistributorRoutes from "./modules/dashboard-distributor/routes";
import StaffRoutes from "./modules/dashboard-staff/routes";

function App() {
  // ✅ State theo dõi trạng thái đăng nhập & role
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem("isAuthenticated") === "true"
  );
  const [userRole, setUserRole] = useState(localStorage.getItem("userRole"));

  // ✅ Cập nhật state khi có thay đổi role hoặc logout
  useEffect(() => {
    const handleRoleChanged = () => {
      const auth = localStorage.getItem("isAuthenticated") === "true";
      const role = localStorage.getItem("userRole");
      setIsAuthenticated(auth);
      setUserRole(role);
    };

    window.addEventListener("roleChanged", handleRoleChanged);
    return () => window.removeEventListener("roleChanged", handleRoleChanged);
  }, []);

  // ✅ Nếu chưa login → chỉ hiển thị trang login
  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  // ✅ Nếu login rồi → render dashboard đúng role
  let DashboardRoutes;
  switch (userRole) {
    case "admin":
      DashboardRoutes = <AdminRoutes />;
      break;
    case "supplier":
      DashboardRoutes = <SupplierRoutes />;
      break;
    case "distributor":
      DashboardRoutes = <DistributorRoutes />;
      break;
    case "staff":
      DashboardRoutes = <StaffRoutes />;
      break;
    default:
      // Nếu role không hợp lệ → reset login
      localStorage.removeItem("isAuthenticated");
      localStorage.removeItem("userRole");
      window.dispatchEvent(new Event("roleChanged"));
      return <Navigate to="/login" replace />;
  }

  return (
    <Routes>
      {/* ✅ Logout luôn có thể truy cập */}
      <Route path="/logout" element={<LogoutPage />} />

      {/* ✅ Render dashboard tương ứng */}
      <Route path="/*" element={DashboardRoutes} />

      {/* ✅ Fallback: Nếu route không tồn tại */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
