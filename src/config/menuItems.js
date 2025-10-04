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
  CogIcon,
  // Icons for Users submenus (optional, for nested display)
  UserGroupIcon,
  StarIcon,
  ChatBubbleLeftIcon,
  ShoppingBagIcon
} from "@heroicons/react/24/outline";

const menuItems = [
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
      { name: "Quản lý đơn hàng luân chuyển", path: "/orders/transfer" },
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
      { name: "Danh sách kho hàng", path: "/warehouse/list" },
      { name: "Quản lý nhập kho", path: "/warehouse/import" },
      { name: "Quản lý xuất kho", path: "/warehouse/export" },
      { name: "Kiểm kê tồn kho", path: "/warehouse/inventory-check" },
      { name: "Điều chuyển kho", path: "/warehouse/transfer" }
    ]
  },
  {
    name: "Quản lý Sản phẩm",
    icon: TagIcon,
    path: "/products/all",
    submenus: [
      { name: "Tất cả sản phẩm", path: "/products/all" },
      { name: "Nhóm sản phẩm", path: "/products/groups" },
      { name: "Giá & tồn kho", path: "/products/price-stock" },
      { name: "Quản lý combo", path: "/products/combo" }
    ]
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
    icon: BuildingStorefrontIcon,
    path: "/brands/info",
    submenus: [
      { name: "Thông tin thương hiệu", path: "/brands/info" },
      { name: "Danh mục sản phẩm", path: "/brands/categories" },
      { name: "Tin tức & sự kiện", path: "/brands/events" },
      { name: "Banner & sản phẩm nổi bật", path: "/brands/highlights" }
    ]
  },
  // Updated Users section with aligned paths (staff, customers, distributors, suppliers)
  {
    name: "Quản lý Người dùng",
    icon: UsersIcon,
    path: "/users", // Landing page
    submenus: [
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
      },
      {
        name: "Nhà phân phối",
        path: "/users/distributors",
        submenus: [
          { name: "Thêm/sửa/xóa", path: "/users/distributors/manage" },
          { name: "Danh sách NPP", path: "/users/distributors/list" },
          { name: "Chi tiết NPP", path: "/users/distributors/detail" },
          { name: "Phân bổ đơn hàng", path: "/users/distributors/orders" },
          { name: "Kết nối vận chuyển", path: "/users/distributors/shipping" }
        ]
      },
      {
        name: "Nhãn hàng",
        path: "/users/suppliers",
        submenus: [
          { name: "Thêm/sửa/xóa", path: "/users/suppliers/manage" },
          { name: "Danh sách nhãn hàng", path: "/users/suppliers/list" },
          { name: "Chi tiết nhãn hàng", path: "/users/suppliers/detail" },
          {
            name: "Theo dõi kho nhãn hàng",
            path: "/users/suppliers/inventory"
          },
          { name: "Kết nối giao hàng", path: "/users/suppliers/shipping" },
          { name: "Theo dõi sản phẩm", path: "/users/suppliers/products" }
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

export default menuItems;
