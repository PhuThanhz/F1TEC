import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Auth pages
import LoginPage from "./modules/auth/LoginPage";
import LogoutPage from "./modules/auth/LogoutPage";

// Dashboard Admin (chỉ còn module này)
import AdminRoutes from "./modules/dashboard-admin/routes";

function App() {
  // Trạng thái đăng nhập và vai trò người dùng
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem("isAuthenticated") === "true"
  );
  const [userRole, setUserRole] = useState(localStorage.getItem("userRole"));

  // Lắng nghe sự kiện thay đổi vai trò người dùng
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

  // Nếu chưa đăng nhập → quay về trang đăng nhập
  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  // Nếu đã đăng nhập → render dashboard admin
  if (userRole !== "admin") {
    // Nếu role không phải admin, logout và quay lại login
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userRole");
    window.dispatchEvent(new Event("roleChanged"));
    return <Navigate to="/login" replace />;
  }

  return (
    <Routes>
      {/* Đăng xuất */}
      <Route path="/logout" element={<LogoutPage />} />

      {/* Dashboard admin */}
      <Route path="/*" element={<AdminRoutes />} />

      {/* Mặc định điều hướng về dashboard */}
      <Route path="*" element={<Navigate to="/dashboard/overview" replace />} />
    </Routes>
  );
}

export default App;
