import { Routes, Route, Navigate } from "react-router-dom";
import CommonLayout from "../../layouts/CommonLayout";
import Overview from "../../components/Overview";

// ==================== Dashboard Module ====================
import {
  DashboardOverviewPage,
  AnalyticsPage,
  PerformancePage
} from "./dashboard/page";

// ==================== Orders Module ====================
import AllOrdersPage from "./orders/pages/AllOrdersPage";
import DispatchPage from "./orders/pages/DispatchPage";
import ReportPage from "./orders/pages/ReportPage";
import TransferOrdersPage from "./orders/pages/TransferOrdersPage";
import NewOrderPage from "./orders/pages/NewOrderPage";

// ==================== Transportation Module ====================
import OverviewPage from "./transportation/page/Overview";
import TransportationPage from "./transportation/page/Transportation";
import CODManagementPage from "./transportation/page/CODManagement";
import PackagingPage from "./transportation/page/Packaging";

// ==================== Warehouse Module ====================
import {
  ListWarehousesPage,
  ImportPage,
  ExportPage,
  InventoryCheckPage,
  TransferPage,
  PurchaseOrdersPage,
  ReturnImportPage,
  SuppliersPage,
  HistoryPage
} from "./warehouse/page";

// ==================== Products Module ====================
import {
  AllProductsPage,
  NewProductPage,
  GroupsPage,
  AttributesPage,
  PriceStockPage,
  ComboPage,
  NewComboPage,
  CategoriesPage
} from "./products/page";

// ==================== Content Module ====================
import {
  BannerPage,
  NewsPage,
  StaticPagesPage,
  CouponsPage,
  PromotionsPage
} from "./content/page";

// ==================== Brands Module ====================
import {
  BrandsListPage,
  AddBrandPage,
  BrandDetailsPage,
  BrandsReportsPage,
  BrandsSuppliersPage
} from "./brands/page";

// ==================== Account Module ====================
import { AccountInfoPage, SecurityPage } from "./account/page";

// ==================== Payments Module ====================
import {
  PaymentMethodsPage,
  TransactionsPage,
  CODPage,
  RefundsPage,
  ReconciliationPage,
  ReportsPage
} from "./payments";

// ==================== Sync Module ====================
import KetNoiKenhBan from "./sync/page/KetNoiKenhBan";
import QuanLyTrangThaiDon from "./sync/page/QuanLyTrangThaiDon";
import BaoCaoDoanhThuDaKenh from "./sync/page/BaoCaoDoanhThuDaKenh";

// ==================== Users Module ====================
// Core pages
import StaffPage from "./users/page/staff/StaffPage";
import UsersOverviewPage from "./users/page/overview/UsersOverviewPage";
import RolesList from "./users/components/roles/RolesList";
import CreateRole from "./users/components/roles/CreateRole";

// ✅ Customers
import CustomerPage from "./users/page/customers";
import AllCustomersPage from "./users/page/customers/AllCustomersPage";
import MembershipPage from "./users/page/customers/MembershipPage";
import RequestsPage from "./users/page/customers/RequestsPage";
import ReviewsPage from "./users/page/customers/ReviewsPage";
import PurchaseHistoryPage from "./users/page/customers/PurchaseHistoryPage";
import BehaviorAnalyticsPage from "./users/page/customers/BehaviorAnalyticsPage";

// ✅ Suppliers (Nhãn hàng)
import {
  SupplierPage,
  SupplierManagePage,
  SupplierListPage,
  SupplierDetailPage,
  SupplierInventoryPage,
  SupplierShippingPage,
  SupplierProductsPage
} from "./users/page/suppliers";

export default function AdminRoutes() {
  return (
    <CommonLayout>
      <Routes>
        {/* Home */}
        <Route path="/" element={<Overview />} />

        {/* Dashboard */}
        <Route path="/dashboard/overview" element={<DashboardOverviewPage />} />
        <Route path="/dashboard/analytics" element={<AnalyticsPage />} />
        <Route path="/dashboard/performance" element={<PerformancePage />} />

        {/* Orders */}
        <Route path="/orders/all" element={<AllOrdersPage />} />
        <Route path="/new-order" element={<NewOrderPage />} />
        <Route path="/orders/dispatch" element={<DispatchPage />} />
        <Route path="/orders/report" element={<ReportPage />} />
        <Route path="/orders/transfer" element={<TransferOrdersPage />} />

        {/* Transportation */}
        <Route
          path="/transportation"
          element={<Navigate to="/transportation/overview" replace />}
        />
        <Route path="/transportation/overview" element={<OverviewPage />} />
        <Route path="/transportation/main" element={<TransportationPage />} />
        <Route path="/transportation/cod" element={<CODManagementPage />} />
        <Route path="/transportation/packaging" element={<PackagingPage />} />

        {/* Warehouse */}
        <Route path="/warehouse/list" element={<ListWarehousesPage />} />
        <Route path="/warehouse/import" element={<ImportPage />} />
        <Route path="/warehouse/export" element={<ExportPage />} />
        <Route
          path="/warehouse/inventory-check"
          element={<InventoryCheckPage />}
        />
        <Route path="/warehouse/transfer" element={<TransferPage />} />
        <Route
          path="/warehouse/purchase-orders"
          element={<PurchaseOrdersPage />}
        />
        <Route path="/warehouse/return-import" element={<ReturnImportPage />} />
        <Route path="/warehouse/suppliers" element={<SuppliersPage />} />
        <Route path="/warehouse/history" element={<HistoryPage />} />

        {/* Products */}
        <Route path="/products/all" element={<AllProductsPage />} />
        <Route path="/new-product" element={<NewProductPage />} />
        <Route path="/products/groups" element={<GroupsPage />} />
        <Route path="/products/attributes" element={<AttributesPage />} />
        <Route path="/products/price-stock" element={<PriceStockPage />} />
        <Route path="/products/combo" element={<ComboPage />} />
        <Route path="/new-combo" element={<NewComboPage />} />
        <Route path="/products/categories" element={<CategoriesPage />} />

        {/* Content */}
        <Route path="/content/banner" element={<BannerPage />} />
        <Route path="/content/news" element={<NewsPage />} />
        <Route path="/content/pages" element={<StaticPagesPage />} />
        <Route path="/content/coupons" element={<CouponsPage />} />
        <Route path="/content/promotions" element={<PromotionsPage />} />

        {/* Brands */}
        <Route
          path="/brands"
          element={<Navigate to="/brands/list" replace />}
        />
        <Route path="/brands/list" element={<BrandsListPage />} />
        <Route path="/brands/add" element={<AddBrandPage />} />
        <Route path="/brands/details/:id" element={<BrandDetailsPage />} />
        <Route path="/brands/reports" element={<BrandsReportsPage />} />
        <Route path="/brands/suppliers" element={<BrandsSuppliersPage />} />

        {/* Account */}
        <Route path="/account/info" element={<AccountInfoPage />} />
        <Route path="/account/security" element={<SecurityPage />} />

        {/* Payments */}
        <Route path="/payments/methods" element={<PaymentMethodsPage />} />
        <Route path="/payments/transactions" element={<TransactionsPage />} />
        <Route path="/payments/cod" element={<CODPage />} />
        <Route path="/payments/refunds" element={<RefundsPage />} />
        <Route
          path="/payments/reconciliation"
          element={<ReconciliationPage />}
        />
        <Route path="/payments/reports" element={<ReportsPage />} />

        {/* Users */}
        <Route
          path="/users"
          element={<Navigate to="/users/overview" replace />}
        />
        <Route path="/users/overview" element={<UsersOverviewPage />} />
        <Route path="/users/staff" element={<StaffPage />} />
        <Route path="/users/roles" element={<RolesList />} />
        <Route path="/users/roles/create" element={<CreateRole />} />

        {/* Customers */}
        <Route path="/users/customers" element={<CustomerPage />} />
        <Route path="/users/customers/all" element={<AllCustomersPage />} />
        <Route
          path="/users/customers/membership"
          element={<MembershipPage />}
        />
        <Route path="/users/customers/requests" element={<RequestsPage />} />
        <Route path="/users/customers/reviews" element={<ReviewsPage />} />
        <Route
          path="/users/customers/history"
          element={<PurchaseHistoryPage />}
        />
        <Route
          path="/users/customers/analytics"
          element={<BehaviorAnalyticsPage />}
        />

        {/* Suppliers */}
        <Route path="/users/suppliers" element={<SupplierPage />} />
        <Route
          path="/users/suppliers/manage"
          element={<SupplierManagePage />}
        />
        <Route path="/users/suppliers/list" element={<SupplierListPage />} />
        <Route
          path="/users/suppliers/detail"
          element={<SupplierDetailPage />}
        />
        <Route
          path="/users/suppliers/inventory"
          element={<SupplierInventoryPage />}
        />
        <Route
          path="/users/suppliers/shipping"
          element={<SupplierShippingPage />}
        />
        <Route
          path="/users/suppliers/products"
          element={<SupplierProductsPage />}
        />

        {/* Sync */}
        <Route path="/sync/channels" element={<KetNoiKenhBan />} />
        <Route path="/sync/orders" element={<QuanLyTrangThaiDon />} />
        <Route path="/sync/report" element={<BaoCaoDoanhThuDaKenh />} />
      </Routes>
    </CommonLayout>
  );
}
