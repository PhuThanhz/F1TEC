// ✅ src/modules/dashboard-supplier/routes.jsx
import { Routes, Route } from "react-router-dom";
import CommonLayout from "../../layouts/CommonLayout";

import DashboardSupplier from "./page/DashboardSupplier";
import SupplierProducts from "./page/SupplierProducts";
import SupplierOrders from "./page/SupplierOrders";
import SupplierInventory from "./page/SupplierInventory";

export default function SupplierRoutes() {
  return (
    <CommonLayout>
      <Routes>
        <Route path="/" element={<DashboardSupplier />} />
        <Route path="/dashboard-supplier" element={<DashboardSupplier />} />
        <Route
          path="/dashboard-supplier/products"
          element={<SupplierProducts />}
        />
        <Route path="/dashboard-supplier/orders" element={<SupplierOrders />} />
        <Route
          path="/dashboard-supplier/inventory"
          element={<SupplierInventory />}
        />
      </Routes>
    </CommonLayout>
  );
}
