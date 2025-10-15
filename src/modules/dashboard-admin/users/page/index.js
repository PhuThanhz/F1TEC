// src/modules/users/index.js

// Landing & Overview
export { default as UsersPage } from "./index"; // Landing cho /users, nếu có file
export { default as OverviewPage } from "./page/overview/UsersOverviewPage"; // Fixed: Path relative đúng (./ thay vì ../)

// Staff
export { default as StaffPage } from "./page/staff/StaffPage";

// Customers - Flat paths trong ./page/customers/
export { default as CustomerPage } from "./page/customers/index"; // Landing cho /users/customers (nếu có index.jsx)
export { default as AllCustomersPage } from "./page/customers/AllCustomersPage";
export { default as MembershipPage } from "./page/customers/MembershipPage";
export { default as NormalMembersPage } from "./page/customers/NormalMembersPage"; // Sub của Membership (nếu flat, giữ nguyên)
export { default as VipMembersPage } from "./page/customers/VipMembersPage"; // Tương tự
export { default as RequestsPage } from "./page/customers/RequestsPage";
export { default as ReviewsPage } from "./page/customers/ReviewsPage";
export { default as PurchaseHistoryPage } from "./page/customers/PurchaseHistoryPage";
export { default as BehaviorAnalyticsPage } from "./page/customers/BehaviorAnalyticsPage"; // Match tên trong App.js

// Distributors (Nhà phân phối đại lý) - Flat trong ./page/distributors/ (khớp 8.4)
export { default as DistributorPage } from "./distributors/index"; // Landing cho /users/distributors
export { default as DistributorManagePage } from "./page/distributors/ManagePage"; // 8.4.1 Tổng quan
export { default as DistributorListPage } from "./page/distributors/ListPage"; // 8.4.2 Danh sách NPP
export { default as DistributorDetailPage } from "./page/distributors/DetailPage"; // 8.4.3 Chi tiết NPP
export { default as DistributorOrdersPage } from "./page/distributors/OrdersPage"; // 8.4.4 Phân bổ đơn hàng cho NPP
export { default as DistributorShippingPage } from "./page/distributors/ShippingPage"; // 8.4.5 Kết nối vận chuyển NPP

// Suppliers (Nhãn hàng) - Flat trong ./page/suppliers/ (khớp 8.3, rename comment cho rõ)
export { default as SupplierPage } from "./page/suppliers/index"; // Landing cho /users/suppliers
export { default as SupplierManagePage } from "./page/suppliers/ManagePage"; // 8.3.1 Tổng quan
export { default as SupplierListPage } from "./page/suppliers/ListPage"; // 8.3.2 Danh sách nhãn hàng
export { default as SupplierDetailPage } from "./page/suppliers/DetailPage"; // 8.3.3 Hiển thị chi tiết nhãn hàng
export { default as SupplierInventoryPage } from "./page/suppliers/InventoryPage"; // 8.3.4 Theo dõi kho nhãn hàng
export { default as SupplierShippingPage } from "./page/suppliers/ShippingPage"; // 8.3.5 Kết nối giao hàng từ nhãn hàng
export { default as SupplierProductsPage } from "./page/suppliers/ProductsPage"; // 8.3.6 Theo dõi sản phẩm

// Optional: Shared components (nếu có, thêm nếu cần dùng chung)
export { default as UserTable } from "./components/UserTable";
export { default as UserForm } from "./components/UserForm";
