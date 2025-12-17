import {
  HomeIcon,
  BuildingOffice2Icon,
  LightBulbIcon,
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

  // ================== COMPANY ==================
  {
    name: "Công ty",
    icon: BuildingOffice2Icon,
    path: "/company/overview",
    submenus: [
      {
        name: "Tổng quan công ty",
        path: "/company/overview",
      },
      {
        name: "Chiến lược công ty",
        path: "/company/strategy",
      },
      {
        name: "Mục tiêu công ty",
        path: "/company/goals",
      },
    ],
  },

  // ================== DEPARTMENTS ==================
  {
    name: "Phòng ban",
    icon: UserGroupIcon,
    path: "/department/list",
    submenus: [
      {
        name: "Danh sách phòng ban",
        path: "/department/list",
      },

      {
        name: "Phân tích & Chiến lược",
        path: "/department/analysis/swot",
        submenus: [
          {
            name: "SWOT phòng ban",
            path: "/department/analysis/swot",
          },
          {
            name: "Chiến lược phòng ban",
            path: "/department/analysis/strategy",
          },
          {
            name: "Mục tiêu phòng ban",
            path: "/department/analysis/goals",
          },
        ],
      },

      {
        name: "Nhân sự phòng ban",
        path: "/department/people/members",
        submenus: [
          {
            name: "Danh sách nhân viên",
            path: "/department/people/members",
          },
          {
            name: "Mục tiêu cá nhân",
            path: "/department/people/personal-goals",
          },
        ],
      },
    ],
  },

  // ================== REPORTS ==================
  {
    name: "Báo cáo",
    icon: DocumentChartBarIcon,
    path: "/reports/overview",
    submenus: [
      {
        name: "Tổng quan báo cáo",
        path: "/reports/overview",
      },
      {
        name: "Phân tích dữ liệu",
        path: "/reports/analytics",
      },
      {
        name: "Hiệu suất hoạt động",
        path: "/reports/performance",
      },
      {
        name: "Báo cáo chiến lược",
        path: "/reports/strategy",
      },
    ],
  },

  // ================== SETTINGS ==================
  {
    name: "Cấu hình",
    icon: Cog6ToothIcon,
    path: "/settings/system",
    submenus: [
      {
        name: "Cấu hình chung",
        path: "/settings/system",
      },
      {
        name: "Người dùng & quyền hạn",
        path: "/settings/users",
      },
    ],
  },

  // ================== HELP ==================
  {
    name: "Trợ giúp",
    icon: QuestionMarkCircleIcon,
    path: "/help/guide",
    submenus: [
      {
        name: "Hướng dẫn sử dụng",
        path: "/help/guide",
      },
      {
        name: "Liên hệ hỗ trợ",
        path: "/help/contact",
      },
      {
        name: "Góp ý cải tiến",
        path: "/help/feedback",
      },
    ],
  },
];
