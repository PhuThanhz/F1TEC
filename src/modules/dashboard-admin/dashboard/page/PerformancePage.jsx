import React, { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  RadarController,
  RadialLinearScale
} from "chart.js";
import { Line, Bar, Pie, Radar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  RadarController,
  RadialLinearScale
);

const PerformancePage = () => {
  const [activeTab, setActiveTab] = useState("orderProcessing");

  const tabs = [
    { id: "orderProcessing", label: "Xử lý đơn hàng" },
    { id: "delivery", label: "Giao hàng & Logistics" },
    { id: "warehouse", label: "Kho hàng" },
    { id: "customerService", label: "Chăm sóc khách hàng" },
    { id: "sellers", label: "Nhà bán hàng" },
    { id: "advanced", label: "Nâng cao" }
  ];

  // Dữ liệu giả lập chung
  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "" } // Title sẽ set trong từng chart
    }
  };

  const renderOrderProcessingTab = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Tỷ lệ đơn xử lý đúng hạn
        </h3>
        <Pie
          options={{
            ...options,
            plugins: {
              ...options.plugins,
              title: { text: "Tỷ lệ đúng hạn (%)" }
            }
          }}
          data={{
            labels: ["Đúng hạn", "Trễ"],
            datasets: [
              { data: [85, 15], backgroundColor: ["#10B981", "#EF4444"] }
            ]
          }}
        />
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Thời gian trung bình xử lý đơn
        </h3>
        <Line
          options={{
            ...options,
            plugins: { ...options.plugins, title: { text: "Thời gian (giờ)" } }
          }}
          data={{
            labels: ["T1", "T2", "T3", "T4", "T5", "T6", "T7"],
            datasets: [
              {
                label: "Thời gian TB",
                data: [2.5, 2.2, 2.8, 1.9, 2.4, 2.1, 2.3],
                borderColor: "#3B82F6"
              }
            ]
          }}
        />
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Tỷ lệ đơn bị hủy/hoàn/trả
        </h3>
        <Bar
          options={{
            ...options,
            plugins: { ...options.plugins, title: { text: "Tỷ lệ (%)" } }
          }}
          data={{
            labels: ["Hủy", "Hoàn", "Trả"],
            datasets: [
              {
                label: "Tỷ lệ",
                data: [5, 3, 2],
                backgroundColor: ["#EF4444", "#F59E0B", "#D97706"]
              }
            ]
          }}
        />
      </div>
    </div>
  );

  const renderDeliveryTab = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Tỷ lệ giao hàng đúng hẹn
        </h3>
        <Pie
          options={{
            ...options,
            plugins: {
              ...options.plugins,
              title: { text: "Tỷ lệ đúng hẹn (%)" }
            }
          }}
          data={{
            labels: ["Đúng hẹn", "Trễ"],
            datasets: [
              { data: [92, 8], backgroundColor: ["#10B981", "#EF4444"] }
            ]
          }}
        />
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Thời gian giao hàng trung bình
        </h3>
        <Line
          options={{
            ...options,
            plugins: { ...options.plugins, title: { text: "Thời gian (ngày)" } }
          }}
          data={{
            labels: ["T1", "T2", "T3", "T4", "T5", "T6", "T7"],
            datasets: [
              {
                label: "Thời gian TB",
                data: [3.1, 2.9, 3.2, 2.8, 3.0, 2.7, 3.1],
                borderColor: "#3B82F6"
              }
            ]
          }}
        />
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Chi phí vận chuyển trung bình
        </h3>
        <Bar
          options={{
            ...options,
            plugins: { ...options.plugins, title: { text: "Chi phí (VND)" } }
          }}
          data={{
            labels: ["Khu vực 1", "Khu vực 2", "Khu vực 3"],
            datasets: [
              {
                label: "Chi phí TB",
                data: [50000, 65000, 80000],
                backgroundColor: "#10B981"
              }
            ]
          }}
        />
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Tỷ lệ đơn bị khiếu nại giao hàng
        </h3>
        <Line
          options={{
            ...options,
            plugins: {
              ...options.plugins,
              title: { text: "Tỷ lệ khiếu nại (%)" }
            }
          }}
          data={{
            labels: ["T1", "T2", "T3", "T4", "T5", "T6", "T7"],
            datasets: [
              {
                label: "Khiếu nại",
                data: [1.2, 1.5, 0.8, 1.1, 1.4, 0.9, 1.0],
                borderColor: "#EF4444"
              }
            ]
          }}
        />
      </div>
    </div>
  );

  const renderWarehouseTab = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Mức tồn kho theo sản phẩm
        </h3>
        <Bar
          options={{
            ...options,
            plugins: { ...options.plugins, title: { text: "Số lượng tồn kho" } }
          }}
          data={{
            labels: ["Sản phẩm A", "Sản phẩm B", "Sản phẩm C"],
            datasets: [
              {
                label: "Tồn kho",
                data: [150, 200, 80],
                backgroundColor: "#3B82F6"
              }
            ]
          }}
        />
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Tốc độ quay vòng hàng
        </h3>
        <Line
          options={{
            ...options,
            plugins: {
              ...options.plugins,
              title: { text: "Quay vòng (lần/tháng)" }
            }
          }}
          data={{
            labels: ["Th1", "Th2", "Th3", "Th4"],
            datasets: [
              {
                label: "Quay vòng",
                data: [4.2, 4.5, 3.8, 4.1],
                borderColor: "#10B981"
              }
            ]
          }}
        />
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Tỷ lệ hết hàng
        </h3>
        <Pie
          options={{
            ...options,
            plugins: {
              ...options.plugins,
              title: { text: "Tỷ lệ hết hàng (%)" }
            }
          }}
          data={{
            labels: ["Có hàng", "Hết hàng"],
            datasets: [
              { data: [95, 5], backgroundColor: ["#10B981", "#EF4444"] }
            ]
          }}
        />
      </div>
    </div>
  );

  const renderCustomerServiceTab = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Thời gian phản hồi trung bình
        </h3>
        <Bar
          options={{
            ...options,
            plugins: { ...options.plugins, title: { text: "Thời gian (phút)" } }
          }}
          data={{
            labels: ["Chat", "Email", "Call"],
            datasets: [
              {
                label: "Thời gian TB",
                data: [5, 30, 2],
                backgroundColor: ["#3B82F6", "#10B981", "#F59E0B"]
              }
            ]
          }}
        />
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Tỷ lệ khiếu nại được giải quyết
        </h3>
        <Pie
          options={{
            ...options,
            plugins: {
              ...options.plugins,
              title: { text: "Tỷ lệ giải quyết (%)" }
            }
          }}
          data={{
            labels: ["Giải quyết", "Chưa"],
            datasets: [
              { data: [88, 12], backgroundColor: ["#10B981", "#EF4444"] }
            ]
          }}
        />
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Mức độ hài lòng khách hàng (CSAT/NPS)
        </h3>
        <Line
          options={{
            ...options,
            plugins: { ...options.plugins, title: { text: "Điểm CSAT/NPS" } }
          }}
          data={{
            labels: ["T1", "T2", "T3", "T4", "T5"],
            datasets: [
              {
                label: "CSAT",
                data: [4.2, 4.5, 4.1, 4.3, 4.4],
                borderColor: "#3B82F6"
              }
            ]
          }}
        />
      </div>
    </div>
  );

  const renderSellersTab = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Hiệu suất vận hành từng shop
        </h3>
        <Radar
          options={{
            ...options,
            plugins: { ...options.plugins, title: { text: "Hiệu suất shop" } }
          }}
          data={{
            labels: ["Xử lý", "Giao hàng", "Phản hồi", "Uy tín"],
            datasets: [
              {
                label: "Shop A",
                data: [80, 90, 70, 85],
                backgroundColor: "rgba(59, 130, 246, 0.2)",
                borderColor: "#3B82F6"
              },
              {
                label: "Shop B",
                data: [75, 85, 80, 90],
                backgroundColor: "rgba(16, 185, 129, 0.2)",
                borderColor: "#10B981"
              }
            ]
          }}
        />
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Điểm uy tín (theo phản hồi, rating)
        </h3>
        <Bar
          options={{
            ...options,
            plugins: { ...options.plugins, title: { text: "Điểm uy tín" } }
          }}
          data={{
            labels: ["Shop 1", "Shop 2", "Shop 3"],
            datasets: [
              {
                label: "Rating",
                data: [4.5, 4.2, 4.8],
                backgroundColor: "#F59E0B"
              }
            ]
          }}
        />
      </div>
    </div>
  );

  const renderAdvancedTab = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Cảnh báo tự động khi chỉ số vượt ngưỡng
        </h3>
        <div className="h-64 flex items-center justify-center bg-yellow-50 rounded p-4">
          <div className="text-center">
            <p className="text-red-600 font-bold">
              Cảnh báo: Tỷ lệ hủy đơn lớn hơn 5%
            </p>
            <ul className="mt-2 text-sm text-gray-600">
              <li>• Shop A: 6.2% (Hành động: Kiểm tra kho)</li>
              <li>• Shop B: 4.1% (Bình thường)</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Dự đoán tồn kho và năng lực giao hàng bằng AI
        </h3>
        <Line
          options={{
            ...options,
            plugins: {
              ...options.plugins,
              title: { text: "Dự đoán tồn kho (đơn vị)" }
            }
          }}
          data={{
            labels: ["Hiện tại", "Tuần 1", "Tuần 2", "Tuần 3"],
            datasets: [
              {
                label: "Thực tế",
                data: [150, 140, 130, null],
                borderColor: "#3B82F6"
              },
              {
                label: "Dự đoán",
                data: [null, 135, 125, 120],
                borderColor: "#EF4444",
                borderDash: [5, 5]
              }
            ]
          }}
        />
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Báo cáo tùy chỉnh & xuất dữ liệu
        </h3>
        <div className="h-64 flex flex-col items-center justify-center bg-gray-50 rounded p-4">
          <p className="text-gray-600 mb-4">
            Chọn tiêu chí: Thời gian, Shop, v.v.
          </p>
          <div className="space-x-2">
            <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm">
              Xuất Excel
            </button>
            <button className="bg-green-600 text-white px-3 py-1 rounded text-sm">
              Xuất PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case "orderProcessing":
        return renderOrderProcessingTab();
      case "delivery":
        return renderDeliveryTab();
      case "warehouse":
        return renderWarehouseTab();
      case "customerService":
        return renderCustomerServiceTab();
      case "sellers":
        return renderSellersTab();
      case "advanced":
        return renderAdvancedTab();
      default:
        return null;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? "border-indigo-500 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="pt-4">{renderTabContent()}</div>
    </div>
  );
};

export default PerformancePage;
