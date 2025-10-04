import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import Overview from "./components/Overview";

// Orders module
import AllOrdersPage from "./modules/orders/pages/AllOrdersPage";
import DispatchPage from "./modules/orders/pages/DispatchPage";
import ReportPage from "./modules/orders/pages/ReportPage";
import TransferOrdersPage from "./modules/orders/pages/TransferOrdersPage";
import NewOrderPage from "./modules/orders/pages/NewOrderPage";

// Transportation module
import OverviewPage from "./modules/transportation/page/Overview";
import TransportationPage from "./modules/transportation/page/Transportation";
import CODManagementPage from "./modules/transportation/page/CODManagement";
import PackagingPage from "./modules/transportation/page/Packaging";

// Warehouse module
import {
  ListWarehousesPage,
  ImportPage,
  ExportPage,
  InventoryCheckPage,
  TransferPage
} from "./modules/warehouse/page";

// Products module
import {
  AllProductsPage,
  NewProductPage,
  GroupsPage,
  AttributesPage,
  PriceStockPage,
  ComboPage
} from "./modules/products/page";

// Content module
import {
  BannerPage,
  NewsPage,
  StaticPagesPage,
  CouponsPage,
  PromotionsPage
} from "./modules/content/page";

// Brands module
import {
  InfoPage,
  CategoriesPage,
  EventsPage,
  HighlightsPage
} from "./modules/brands/page";

// Account module
import { AccountInfoPage, SecurityPage } from "./modules/account/page";

// Dashboard module
import {
  DashboardOverviewPage,
  AnalyticsPage,
  PerformancePage
} from "./modules/dashboard/page";

// Payments module
import {
  PaymentMethodsPage,
  TransactionsPage,
  CODPage,
  RefundsPage,
  ReconciliationPage,
  ReportsPage
} from "./modules/payments";

// Sync module
import KetNoiKenhBan from "./modules/sync/page/KetNoiKenhBan";
import QuanLyTrangThaiDon from "./modules/sync/page/QuanLyTrangThaiDon";
import BaoCaoDoanhThuDaKenh from "./modules/sync/page/BaoCaoDoanhThuDaKenh";

// Users module
import StaffPage from "./modules/users/page/staff/StaffPage";

// ✅ Customers module
import CustomerPage from "./modules/users/page/customers";
import AllCustomersPage from "./modules/users/page/customers/AllCustomersPage";
import MembershipPage from "./modules/users/page/customers/MembershipPage";
import RequestsPage from "./modules/users/page/customers/RequestsPage";
import ReviewsPage from "./modules/users/page/customers/ReviewsPage";
import PurchaseHistoryPage from "./modules/users/page/customers/PurchaseHistoryPage";
import BehaviorAnalyticsPage from "./modules/users/page/customers/BehaviorAnalyticsPage";

import "./App.css";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [openMenus, setOpenMenus] = useState({});

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const toggleSubmenu = (menu) => {
    setOpenMenus((prev) => ({
      ...prev,
      [menu]: !prev[menu]
    }));
  };
  const handleSidebarCollapse = (collapsed) => setIsSidebarCollapsed(collapsed);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col overflow-hidden">
      <Header toggleSidebar={toggleSidebar} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          isOpen={isSidebarOpen}
          toggleSidebar={toggleSidebar}
          openMenus={openMenus}
          toggleSubmenu={toggleSubmenu}
          onCollapse={handleSidebarCollapse}
        />

        <MainContent
          isSidebarOpen={isSidebarOpen}
          isSidebarCollapsed={isSidebarCollapsed}
          toggleSidebar={toggleSidebar}
          className="flex-1 bg-white shadow-sm"
        >
          <Routes>
            {/* Home */}
            <Route path="/" element={<Overview />} />

            {/* Dashboard */}
            <Route
              path="/dashboard/overview"
              element={<DashboardOverviewPage />}
            />
            <Route path="/dashboard/analytics" element={<AnalyticsPage />} />
            <Route
              path="/dashboard/performance"
              element={<PerformancePage />}
            />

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
            <Route
              path="/transportation/main"
              element={<TransportationPage />}
            />
            <Route path="/transportation/cod" element={<CODManagementPage />} />
            <Route
              path="/transportation/packaging"
              element={<PackagingPage />}
            />

            {/* Warehouse */}
            <Route path="/warehouse/list" element={<ListWarehousesPage />} />
            <Route path="/warehouse/import" element={<ImportPage />} />
            <Route path="/warehouse/export" element={<ExportPage />} />
            <Route
              path="/warehouse/inventory-check"
              element={<InventoryCheckPage />}
            />
            <Route path="/warehouse/transfer" element={<TransferPage />} />

            {/* Products */}
            <Route path="/products/all" element={<AllProductsPage />} />
            <Route path="/new-product" element={<NewProductPage />} />
            <Route path="/products/groups" element={<GroupsPage />} />
            <Route path="/products/attributes" element={<AttributesPage />} />
            <Route path="/products/price-stock" element={<PriceStockPage />} />
            <Route path="/products/combo" element={<ComboPage />} />

            {/* Content */}
            <Route path="/content/banner" element={<BannerPage />} />
            <Route path="/content/news" element={<NewsPage />} />
            <Route path="/content/pages" element={<StaticPagesPage />} />
            <Route path="/content/coupons" element={<CouponsPage />} />
            <Route path="/content/promotions" element={<PromotionsPage />} />

            {/* Brands */}
            <Route path="/brands/info" element={<InfoPage />} />
            <Route path="/brands/categories" element={<CategoriesPage />} />
            <Route path="/brands/events" element={<EventsPage />} />
            <Route path="/brands/highlights" element={<HighlightsPage />} />

            {/* Account */}
            <Route path="/account/info" element={<AccountInfoPage />} />
            <Route path="/account/security" element={<SecurityPage />} />

            {/* Payments */}
            <Route path="/payments/methods" element={<PaymentMethodsPage />} />
            <Route
              path="/payments/transactions"
              element={<TransactionsPage />}
            />
            <Route path="/payments/cod" element={<CODPage />} />
            <Route path="/payments/refunds" element={<RefundsPage />} />
            <Route
              path="/payments/reconciliation"
              element={<ReconciliationPage />}
            />
            <Route path="/payments/reports" element={<ReportsPage />} />

            {/* Users */}
            <Route path="/users/staff" element={<StaffPage />} />

            {/* ✅ Customers */}
            <Route path="/users/customers" element={<CustomerPage />} />
            <Route path="/users/customers/all" element={<AllCustomersPage />} />
            <Route
              path="/users/customers/membership"
              element={<MembershipPage />}
            />
            <Route
              path="/users/customers/requests"
              element={<RequestsPage />}
            />
            <Route path="/users/customers/reviews" element={<ReviewsPage />} />
            <Route
              path="/users/customers/history"
              element={<PurchaseHistoryPage />}
            />
            <Route
              path="/users/customers/analytics"
              element={<BehaviorAnalyticsPage />}
            />

            <Route
              path="/users/brands/*"
              element={<div>Quản lý nhãn hàng</div>}
            />
            <Route
              path="/users/distributors/*"
              element={<div>Quản lý nhà phân phối</div>}
            />

            {/* Sync */}
            <Route path="/sync/channels" element={<KetNoiKenhBan />} />
            <Route path="/sync/orders" element={<QuanLyTrangThaiDon />} />
            <Route path="/sync/report" element={<BaoCaoDoanhThuDaKenh />} />
          </Routes>
        </MainContent>
      </div>
    </div>
  );
}

export default App;
