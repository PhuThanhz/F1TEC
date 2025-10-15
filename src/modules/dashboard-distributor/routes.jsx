import { Routes, Route, Navigate } from "react-router-dom";
import Header from "../../components/Header";
import Sidebar from "../../components/Sidebar";
import MainContent from "../../components/MainContent";

function DistributorOverview() {
  return <div className="p-6">Trang tổng quan Nhà phân phối</div>;
}
function ShippingManager() {
  return <div className="p-6">Quản lý vận chuyển</div>;
}
function OrdersPage() {
  return <div className="p-6">Đơn hàng nhận từ Admin</div>;
}

export default function DistributorRoutes() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <MainContent>
          <Routes>
            <Route
              path="/dashboard-distributor"
              element={<DistributorOverview />}
            />
            <Route
              path="/dashboard-distributor/orders"
              element={<OrdersPage />}
            />
            <Route
              path="/dashboard-distributor/shipping"
              element={<ShippingManager />}
            />
            <Route
              path="*"
              element={<Navigate to="/dashboard-distributor" replace />}
            />
          </Routes>
        </MainContent>
      </div>
    </div>
  );
}
