import { useState } from "react";
import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  Smartphone,
  TrendingUp,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Clock,
  Zap,
  Calendar,
  Eye
} from "lucide-react";

// Import components
import StatsCard from "../components/overview/StatsCard";
import RevenueChart from "../components/overview/RevenueChart";
import OrderStatusPie from "../components/overview/OrderStatusPie";
import TrafficScatter from "../components/overview/TrafficScatter";
import PromotionsList from "../components/overview/PromotionsList";
import TopProductsList from "../components/overview/TopProductsList";
import RecentActivitiesList from "../components/overview/RecentActivitiesList";
import LogisticsBar from "../components/overview/LogisticsBar";
import PageHeader from "../components/overview/PageHeader";
const OverviewPage = () => {
  const [timeRange, setTimeRange] = useState("7days");

  // Dữ liệu (giữ nguyên, sau tách ra data.js)
  const revenueData = [
    { month: "T1", revenue: 42000000, orders: 120, profit: 12000000 },
    { month: "T2", revenue: 58000000, orders: 150, profit: 18000000 },
    { month: "T3", revenue: 51000000, orders: 130, profit: 15000000 },
    { month: "T4", revenue: 72000000, orders: 180, profit: 22000000 },
    { month: "T5", revenue: 65000000, orders: 160, profit: 19000000 },
    { month: "T6", revenue: 85000000, orders: 200, profit: 26000000 }
  ];

  const orderStatusData = [
    { name: "Hoàn thành", value: 450, color: "#10b981" },
    { name: "Đang xử lý", value: 180, color: "#3b82f6" },
    { name: "Chờ xử lý", value: 120, color: "#f59e0b" },
    { name: "Đã hủy", value: 50, color: "#ef4444" }
  ];

  const topProducts = [
    {
      id: 1,
      name: "Nồi cơm điện Zojirushi NS-ZCC10",
      sold: 145,
      revenue: "2,450,000,000",
      growth: 18
    },
    {
      id: 2,
      name: "Máy lọc nước Torayvino TPF-1000",
      sold: 132,
      revenue: "1,980,000,000",
      growth: 12
    },
    {
      id: 3,
      name: "Cháo ăn dặm Matsuya Organic",
      sold: 89,
      revenue: "890,000,000",
      growth: 5
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: "order",
      message: "Đơn hàng #12345: Nồi cơm Zojirushi đã được đặt",
      time: "2 phút trước",
      status: "new"
    },
    {
      id: 2,
      type: "payment",
      message: "Thanh toán #98765 cho Tã Goo.N đã hoàn thành",
      time: "15 phút trước",
      status: "success"
    },
    {
      id: 3,
      type: "product",
      message: "Sản phẩm 'Sữa Morinaga' sắp hết hàng",
      time: "1 giờ trước",
      status: "warning"
    },
    {
      id: 4,
      type: "user",
      message: "Khách hàng mới đăng ký: Nguyễn Văn A",
      time: "2 giờ trước",
      status: "info"
    },
    {
      id: 5,
      type: "order",
      message: "Đơn hàng #12340: Máy lọc Torayvino đã bị hủy",
      time: "3 giờ trước",
      status: "error"
    }
  ];

  const stats = [
    {
      title: "Tổng doanh thu",
      value: "₫1.5M",
      icon: "DollarSign",
      color: "emerald",
      detail: "So với tháng trước"
    },
    {
      title: "Đơn hàng",
      value: "1,245",
      icon: "ShoppingCart",
      color: "blue",
      detail: "Tổng đơn trong tháng"
    },
    {
      title: "Khách hàng",
      value: "892",
      icon: "Users",
      color: "purple",
      detail: "Khách hàng hoạt động"
    },
    {
      title: "Sản phẩm",
      value: "2,341",
      icon: "Package",
      color: "orange",
      detail: "Tồn kho hiện tại"
    },
    {
      title: "Traffic Website",
      value: "45,200",
      icon: "Smartphone",
      color: "indigo",
      detail: "Lượt truy cập hàng ngày"
    },
    {
      title: "Tỷ lệ chuyển đổi",
      value: "3.8%",
      icon: "TrendingUp",
      color: "teal",
      detail: "Tỷ lệ mua hàng"
    }
  ];

  const trafficData = [
    { source: "Organic Search", visits: 18234, conversion: 4.2 },
    { source: "Direct", visits: 12345, conversion: 5.1 },
    { source: "Social Media", visits: 8765, conversion: 2.8 },
    { source: "Paid Ads", visits: 5432, conversion: 3.5 },
    { source: "Referral", visits: 4321, conversion: 4.0 }
  ];

  const promotions = [
    {
      id: 1,
      title: "Flash Sale Zojirushi Rice Cooker",
      discount: "Giảm 20%",
      endDate: "05/10/2025",
      participants: 1234,
      status: "active"
    },
    {
      id: 2,
      title: "Mua Tã Goo.N Tặng Sữa Morinaga",
      discount: "Mua 1 Tặng 1",
      endDate: "10/10/2025",
      participants: 567,
      status: "active"
    },
    {
      id: 3,
      title: "Giảm giá Torayvino Filter",
      discount: "Giảm ₫500K",
      endDate: "15/10/2025",
      participants: 890,
      status: "upcoming"
    }
  ];

  const logisticsData = [
    { region: "Miền Bắc", delivered: 320, onTime: 95, delayed: 5 },
    { region: "Miền Trung", delivered: 180, onTime: 88, delayed: 12 },
    { region: "Miền Nam", delivered: 450, onTime: 97, delayed: 3 }
  ];

  // Function helper dùng chung (cho activities và promotions)
  const getActivityIcon = (status) => {
    switch (status) {
      case "success":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case "error":
        return <XCircle className="w-4 h-4 text-red-500" />;
      case "new":
        return <Clock className="w-4 h-4 text-blue-500" />;
      case "active":
        return <Zap className="w-4 h-4 text-purple-500" />;
      case "upcoming":
        return <Calendar className="w-4 h-4 text-gray-500" />;
      case "info":
        return <Eye className="w-4 h-4 text-indigo-500" />;
      default:
        return <Eye className="w-4 h-4 text-gray-500" />;
    }
  };

  // Map string icon sang component
  const mapIcon = {
    DollarSign,
    ShoppingCart,
    Users,
    Package,
    Smartphone,
    TrendingUp
  };

  // Map icons cho stats
  const statsWithIcons = stats.map((stat) => ({
    ...stat,
    icon: mapIcon[stat.icon]
  }));

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <PageHeader timeRange={timeRange} onTimeRangeChange={setTimeRange} />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        {statsWithIcons.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <RevenueChart data={revenueData} />
        <OrderStatusPie data={orderStatusData} />
      </div>

      {/* Traffic & Promotions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <TrafficScatter data={trafficData} />
        <PromotionsList
          promotions={promotions}
          getActivityIcon={getActivityIcon}
        />
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <TopProductsList topProducts={topProducts} />
        <RecentActivitiesList
          recentActivities={recentActivities}
          getActivityIcon={getActivityIcon}
        />
        <LogisticsBar data={logisticsData} />
      </div>
    </div>
  );
};

export default OverviewPage;
