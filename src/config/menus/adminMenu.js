import {
  HomeIcon,
  BuildingOffice2Icon,
  UserGroupIcon,
  DocumentChartBarIcon,
  Cog6ToothIcon,
  QuestionMarkCircleIcon,
} from "@heroicons/react/24/outline";

export const adminMenu = [
  // ================== DASHBOARD ==================
  {
    name: "Trang tổng quan",
    icon: HomeIcon,
    path: "/dashboard/overview",
    submenus: [],
  },

  // ================== SYSTEM OVERVIEW ==================
  {
    name: "Toàn hệ thống",
    icon: BuildingOffice2Icon,
    path: "/company/overview",
    submenus: [
      {
        name: "Tổng quan vận hành",
        path: "/company/overview",
      },
      {
        name: "Danh sách nhà hàng",
        path: "/company/strategy",
      },
      {
        name: "Chỉ tiêu & ngưỡng điểm",
        path: "/company/goals",
      },
    ],
  },

  // ================== UNITS / STORES ==================
  {
    name: "Đơn vị vận hành",
    icon: UserGroupIcon,
    path: "/department/list",
    submenus: [
      {
        name: "Phân tích đơn vị",
        path: "/department/analysis/swot",
        submenus: [
          {
            name: "Đánh giá tổng hợp",
            path: "/department/analysis/swot",
          },
          {
            name: "Kế hoạch cải thiện",
            path: "/department/analysis/development-plan",
          },
          {
            name: "Mô hình vận hành",
            path: "/department/analysis/strategy",
          },
        ],
      },
    ],
  },

  // ================== REPORTS & RANKING ==================
  {
    name: "Phân tích & xếp hạng",
    icon: DocumentChartBarIcon,
    path: "/reports/overview",
    submenus: [
      {
        name: "Tổng quan thành tích",
        path: "/reports/overview",
      },
      {
        name: "Phân tích dữ liệu",
        path: "/reports/analytics",
      },
      {
        name: "Bảng xếp hạng",
        path: "/reports/performance",
      },
      {
        name: "Xu hướng hệ thống",
        path: "/reports/strategy",
      },
    ],
  },

  // ================== SYSTEM SETTINGS ==================
  {
    name: "Cài đặt hệ thống",
    icon: Cog6ToothIcon,
    path: "/settings/system",
    submenus: [
      {
        name: "Thiết lập chung",
        path: "/settings/system",
      },
      {
        name: "Người dùng & phân quyền",
        path: "/settings/users",
      },
      {
        name: "Danh sách đơn vị",
        path: "/department/list",
      },
      {
        name: "Danh sách nhân sự",
        path: "/department/members",
      },
    ],
  },

  // ================== SUPPORT ==================
  {
    name: "Hỗ trợ & phản hồi",
    icon: QuestionMarkCircleIcon,
    path: "/help/guide",
    submenus: [
      {
        name: "Hướng dẫn sử dụng",
        path: "/help/guide",
      },
      {
        name: "Hỗ trợ kỹ thuật",
        path: "/help/contact",
      },
      {
        name: "Góp ý hệ thống",
        path: "/help/feedback",
      },
    ],
  },
];
