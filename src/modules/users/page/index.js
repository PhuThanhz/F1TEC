// src/modules/users/index.js

// Landing page Users (nếu có)
export { default as UsersPage } from "./page/index";

// Staff
export { default as StaffPage } from "./page/staff/StaffPage";

// Customers
export { default as CustomerPage } from "./page/customers";
export { default as AllCustomersPage } from "./page/customers/AllCustomersPage";
export { default as MembershipPage } from "./page/customers/MembershipPage";
export { default as RequestsPage } from "./page/customers/RequestsPage";
export { default as ReviewsPage } from "./page/customers/ReviewsPage";
export { default as PurchaseHistoryPage } from "./page/customers/PurchaseHistoryPage";
export { default as BehaviorAnalyticsPage } from "./page/customers/BehaviorAnalyticsPage";

// Distributors
export { default as DistributorPage } from "./page/distributors";
export { default as DistributorManagePage } from "./page/distributors/ManagePage";
export { default as DistributorListPage } from "./page/distributors/ListPage";
export { default as DistributorDetailPage } from "./page/distributors/DetailPage";
export { default as DistributorOrdersPage } from "./page/distributors/OrdersPage";
export { default as DistributorShippingPage } from "./page/distributors/ShippingPage";

// Suppliers
export { default as SupplierPage } from "./page/suppliers";
export { default as SupplierManagePage } from "./page/suppliers/ManagePage";
export { default as SupplierListPage } from "./page/suppliers/ListPage";
export { default as SupplierDetailPage } from "./page/suppliers/DetailPage";
export { default as SupplierInventoryPage } from "./page/suppliers/InventoryPage";
export { default as SupplierShippingPage } from "./page/suppliers/ShippingPage";
export { default as SupplierProductsPage } from "./page/suppliers/ProductsPage";
