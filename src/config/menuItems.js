// src/config/menuItems.js
import {
  HomeIcon,
  ShoppingCartIcon,
  TruckIcon,
  ArchiveBoxIcon,
  TagIcon,
  MegaphoneIcon,
  BuildingStorefrontIcon,
  UsersIcon,
  UserCircleIcon,
  CreditCardIcon,
  ArrowsRightLeftIcon,
  ChartBarIcon,
  DocumentTextIcon,
  ShoppingBagIcon
} from "@heroicons/react/24/outline";

/* ======================================================
   🧭 ADMIN DASHBOARD MENU (giữ nguyên full chi tiết, thêm module Quản lý Thương hiệu)
   ====================================================== */
export const adminMenu = [
  {
    name: "Trang tổng quan",
    icon: HomeIcon,
    path: "/dashboard/overview",
    submenus: [
      { name: "Hiển thị tổng quan", path: "/dashboard/overview" },
      { name: "Biểu đồ & phân tích", path: "/dashboard/analytics" },
      { name: "Hiệu suất vận hành", path: "/dashboard/performance" }
    ],
    badge: { text: "5+", color: "bg-blue-600" }
  },
  {
    name: "Quản lý Đơn hàng",
    icon: ShoppingCartIcon,
    path: "/orders/all",
    submenus: [
      { name: "Tất cả đơn hàng", path: "/orders/all" },
      { name: "Điều phối giao hàng", path: "/orders/dispatch" },
      { name: "Xuất báo cáo", path: "/orders/report" }
    ],
    badge: { text: "12", color: "bg-orange-600" }
  },
  {
    name: "Quản lý Vận chuyển",
    icon: TruckIcon,
    path: "/transportation",
    submenus: [
      { name: "Tổng quan", path: "/transportation/overview" },
      { name: "Quản lý thu hộ", path: "/transportation/cod" },
      { name: "Vận chuyển", path: "/transportation/packaging" }
    ],
    badge: { text: "8", color: "bg-green-600" }
  },
  {
    name: "Quản lý Kho",
    icon: ArchiveBoxIcon,
    path: "/warehouse/list",
    submenus: [
      { name: "Chi tiết tồn kho", path: "/warehouse/list" },
      { name: "Đặt hàng", path: "/warehouse/purchase-orders" },
      { name: "Nhập hàng", path: "/warehouse/import" },
      { name: "Trả hàng nhập", path: "/warehouse/return-import" },
      { name: "Nhà cung cấp", path: "/warehouse/suppliers" },
      { name: "Kiểm kho", path: "/warehouse/inventory-check" },
      { name: "Điều chuyển", path: "/warehouse/transfer" },
      { name: "Lịch sử", path: "/warehouse/history" }
    ]
  },
  {
    name: "Quản lý Sản phẩm",
    icon: TagIcon,
    path: "/products/all",
    submenus: [
      { name: "Tất cả sản phẩm", path: "/products/all" },
      { name: "Nhóm sản phẩm", path: "/products/groups" },
      { name: "Loại sản phẩm", path: "/products/categories" }
      //     { name: "Giá & tồn kho", path: "/products/price-stock" },
      //     { name: "Quản lý combo", path: "/products/combo" }
    ]
  },
  {
    name: "Quản lý Thương hiệu", // ← Module mới được thêm
    icon: BuildingStorefrontIcon,
    path: "/brands/list",
    submenus: [
      { name: "Danh sách thương hiệu", path: "/brands/list" },
      { name: "Thêm thương hiệu mới", path: "/brands/add" },
      { name: "Báo cáo thương hiệu", path: "/brands/reports" },
      { name: "Kết nối nhà cung cấp", path: "/brands/suppliers" }
    ],
    badge: { text: "15", color: "bg-indigo-600" }
  },
  {
    name: "Quản lý Nội dung & Khuyến mãi",
    icon: MegaphoneIcon,
    path: "/content/banner",
    submenus: [
      { name: "Quản lý banner & slider", path: "/content/banner" },
      { name: "Quản lý tin tức", path: "/content/news" },
      { name: "Tạo mã khuyến mãi", path: "/content/coupons" },
      { name: "Tạo chương trình khuyến mãi", path: "/content/promotions" }
    ]
  },
  {
    name: "Báo cáo",
    icon: ChartBarIcon, // ← Đổi icon cho phù hợp hơn với báo cáo
    path: "/reports/overview",
    submenus: [
      { name: "Báo cáo tổng quan", path: "/reports/overview" },
      { name: "Báo cáo doanh thu", path: "/reports/revenue" },
      { name: "Báo cáo đơn hàng", path: "/reports/orders" },
      { name: "Báo cáo khách hàng", path: "/reports/customers" }
    ]
  },
  {
    name: "Quản lý Người dùng",
    icon: UsersIcon,
    path: "/users",
    submenus: [
      { name: "Tổng quan", path: "/users/overview" },
      { name: "Nhân viên", path: "/users/staff" },
      {
        name: "Khách hàng",
        path: "/users/customers",
        submenus: [
          { name: "Xem toàn bộ KH", path: "/users/customers/all" },
          {
            name: "Quản lý hạng thành viên",
            path: "/users/customers/membership",
            submenus: [
              {
                name: "Khách hàng thường",
                path: "/users/customers/membership/normal"
              },
              {
                name: "Khách hàng VIP",
                path: "/users/customers/membership/vip"
              }
            ]
          },
          { name: "Quản lý yêu cầu", path: "/users/customers/requests" },
          { name: "Đánh giá từ khách", path: "/users/customers/reviews" },
          { name: "Lịch sử mua hàng", path: "/users/customers/history" },
          { name: "Phân tích hành vi", path: "/users/customers/analytics" }
        ]
      }
    ],
    badge: { text: "247", color: "bg-purple-600" }
  },
  {
    name: "Quản lý Tài khoản",
    icon: UserCircleIcon,
    path: "/account/info",
    submenus: [
      { name: "Thông tin tài khoản", path: "/account/info" },
      { name: "Bảo mật", path: "/account/security" }
    ]
  },
  {
    name: "Quản lý Thanh toán & Đối soát",
    icon: CreditCardIcon,
    path: "/payments/methods",
    submenus: [
      { name: "Phương thức thanh toán", path: "/payments/methods" },
      { name: "Giao dịch thanh toán", path: "/payments/transactions" },
      { name: "COD", path: "/payments/cod" },
      { name: "Hoàn tiền", path: "/payments/refunds" },
      { name: "Đối soát doanh thu", path: "/payments/reconciliation" },
      { name: "Xuất báo cáo", path: "/payments/reports" }
    ]
  },
  {
    name: "Quản lý đồng bộ ĐH đa kênh",
    icon: ArrowsRightLeftIcon,
    path: "/sync/channels",
    submenus: [
      { name: "Kết nối kênh bán", path: "/sync/channels" },
      { name: "Trạng thái đơn", path: "/sync/orders" },
      { name: "Báo cáo doanh thu đa kênh", path: "/sync/report" }
    ],
    badge: { text: "Sync 95%", color: "bg-indigo-600" }
  }
];

/* ======================================================
   🏷️ SUPPLIER MENU
   ====================================================== */
export const supplierMenu = [
  { name: "Trang tổng quan", icon: HomeIcon, path: "/dashboard-supplier" },
  { name: "Sản phẩm", icon: TagIcon, path: "/dashboard-supplier/products" },
  {
    name: "Đơn hàng",
    icon: ShoppingBagIcon,
    path: "/dashboard-supplier/orders"
  },
  {
    name: "Kho hàng",
    icon: ArchiveBoxIcon,
    path: "/dashboard-supplier/inventory"
  }
];

/* ======================================================
   👷 STAFF MENU
   ====================================================== */
export const staffMenu = [
  { name: "Trang tổng quan", icon: HomeIcon, path: "/dashboard-staff" },
  {
    name: "Công việc được giao",
    icon: DocumentTextIcon,
    path: "/dashboard-staff/tasks"
  },
  {
    name: "Báo cáo cá nhân",
    icon: ChartBarIcon,
    path: "/dashboard-staff/reports"
  }
];

/* ======================================================
   🧩 GỘP MENU THEO ROLE
   ====================================================== */
export const MENU_BY_ROLE = {
  admin: adminMenu,
  supplier: supplierMenu,
  staff: staffMenu
};

// ✅ Export mặc định để Sidebar cũ vẫn chạy được
export default adminMenu;

// đặt hàng
// trả hàng nhập
// nhà cung cấp
// lịch sử
