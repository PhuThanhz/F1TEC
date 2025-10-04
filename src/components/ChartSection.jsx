import React from "react";
import { Bar, Line, Pie, Doughnut, Radar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  RadialLinearScale,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  RadialLinearScale,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const ChartSection = () => {
  const salesData = {
    labels: ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6"],
    datasets: [
      {
        label: "Doanh thu (VNĐ)",
        data: [1200000, 1900000, 3000000, 2500000, 4000000, 3500000],
        backgroundColor: "rgba(30, 144, 255, 0.8)",
        borderColor: "rgba(30, 144, 255, 1)",
        borderWidth: 1
      },
      {
        label: "Chi phí (VNĐ)",
        data: [800000, 1000000, 1500000, 1200000, 2000000, 1800000],
        backgroundColor: "rgba(255, 99, 132, 0.7)",
        borderColor: "rgba(255, 99, 132, 1)",
        borderWidth: 1
      }
    ]
  };

  const orderTrendData = {
    labels: ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6"],
    datasets: [
      {
        label: "Số đơn hàng",
        data: [50, 70, 90, 60, 110, 100],
        fill: true,
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        borderColor: "rgba(75, 192, 192, 1)",
        tension: 0.4
      }
    ]
  };

  const categoryPieData = {
    labels: ["Điện tử", "Thời trang", "Gia dụng", "Thực phẩm"],
    datasets: [
      {
        data: [40, 30, 20, 10],
        backgroundColor: [
          "rgba(255, 99, 132, 0.7)",
          "rgba(54, 162, 235, 0.7)",
          "rgba(255, 206, 86, 0.7)",
          "rgba(75, 192, 192, 0.7)"
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)"
        ],
        borderWidth: 1
      }
    ]
  };

  const transportData = {
    labels: ["ĐVVC 1", "ĐVVC 2", "ĐVVC 3", "ĐVVC 4"],
    datasets: [
      {
        label: "Tỷ lệ giao hàng thành công (%)",
        data: [95, 88, 92, 85],
        backgroundColor: "rgba(153, 102, 255, 0.7)",
        borderColor: "rgba(153, 102, 255, 1)",
        borderWidth: 1
      }
    ]
  };

  const inventoryData = {
    labels: ["Còn hàng", "Sắp hết", "Hết hàng"],
    datasets: [
      {
        data: [70, 20, 10],
        backgroundColor: [
          "rgba(75, 192, 192, 0.7)",
          "rgba(255, 206, 86, 0.7)",
          "rgba(255, 99, 132, 0.7)"
        ],
        borderColor: [
          "rgba(75, 192, 192, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(255, 99, 132, 1)"
        ],
        borderWidth: 1
      }
    ]
  };

  const promotionData = {
    labels: ["Tuần 1", "Tuần 2", "Tuần 3", "Tuần 4"],
    datasets: [
      {
        label: "Tỷ lệ chuyển đổi (%)",
        data: [15, 25, 35, 30],
        fill: true,
        backgroundColor: "rgba(153, 102, 255, 0.2)",
        borderColor: "rgba(153, 102, 255, 1)",
        tension: 0.4
      }
    ]
  };

  const brandPerformanceData = {
    labels: ["Thương hiệu A", "Thương hiệu B", "Thương hiệu C"],
    datasets: [
      {
        label: "Doanh số (VNĐ)",
        data: [5000000, 3000000, 4000000],
        backgroundColor: "rgba(54, 162, 235, 0.7)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1
      }
    ]
  };

  const userActivityData = {
    labels: ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6"],
    datasets: [
      {
        label: "Người dùng hoạt động",
        data: [200, 250, 300, 280, 350, 320],
        fill: true,
        backgroundColor: "rgba(255, 159, 64, 0.2)",
        borderColor: "rgba(255, 159, 64, 1)",
        tension: 0.4
      }
    ]
  };

  const accountStatusData = {
    labels: ["Hoạt động", "Tạm khóa", "Xóa"],
    datasets: [
      {
        data: [80, 15, 5],
        backgroundColor: [
          "rgba(75, 192, 192, 0.7)",
          "rgba(255, 206, 86, 0.7)",
          "rgba(255, 99, 132, 0.7)"
        ],
        borderColor: [
          "rgba(75, 192, 192, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(255, 99, 132, 1)"
        ],
        borderWidth: 1
      }
    ]
  };

  const paymentReconcileData = {
    labels: ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6"],
    datasets: [
      {
        label: "Số lượng giao dịch",
        data: [150, 200, 250, 180, 300, 280],
        backgroundColor: "rgba(201, 203, 207, 0.7)",
        borderColor: "rgba(201, 203, 207, 1)",
        borderWidth: 1
      }
    ]
  };

  const syncMultiChannelData = {
    labels: ["Kênh 1", "Kênh 2", "Kênh 3", "Kênh 4"],
    datasets: [
      {
        label: "Tỷ lệ đồng bộ (%)",
        data: [95, 85, 90, 100],
        fill: true,
        backgroundColor: "rgba(255, 99, 132, 0.2)",
        borderColor: "rgba(255, 99, 132, 1)",
        pointBackgroundColor: "rgba(255, 99, 132, 1)"
      }
    ]
  };

  const overallPerformanceData = {
    labels: ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6"],
    datasets: [
      {
        label: "Hiệu suất tổng thể (%)",
        data: [80, 85, 90, 88, 95, 92],
        fill: true,
        backgroundColor: "rgba(54, 162, 235, 0.2)",
        borderColor: "rgba(54, 162, 235, 1)",
        tension: 0.4
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: { legend: { position: "top" } }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <div
        className="chart-container hover-effect card-animation"
        style={{ animationDelay: "0.1s" }}
      >
        <h2 className="text-xl font-semibold mb-4 text-blue-600">
          Doanh thu theo tháng
        </h2>
        <Bar
          data={salesData}
          options={{
            ...chartOptions,
            scales: {
              y: {
                beginAtZero: true,
                ticks: { callback: (value) => value.toLocaleString() + " VNĐ" }
              }
            }
          }}
        />
      </div>
      <div
        className="chart-container hover-effect card-animation"
        style={{ animationDelay: "0.2s" }}
      >
        <h2 className="text-xl font-semibold mb-4 text-blue-600">
          Xu hướng đơn hàng
        </h2>
        <Line
          data={orderTrendData}
          options={{ ...chartOptions, scales: { y: { beginAtZero: true } } }}
        />
      </div>
      <div
        className="chart-container hover-effect card-animation"
        style={{ animationDelay: "0.3s" }}
      >
        <h2 className="text-xl font-semibold mb-4 text-blue-600">
          Phân bổ danh mục sản phẩm
        </h2>
        <Pie data={categoryPieData} options={chartOptions} />
      </div>
      <div
        className="chart-container hover-effect card-animation"
        style={{ animationDelay: "0.4s" }}
      >
        <h2 className="text-xl font-semibold mb-4 text-blue-600">
          Hiệu suất vận chuyển
        </h2>
        <Bar
          data={transportData}
          options={{
            ...chartOptions,
            scales: {
              y: {
                beginAtZero: true,
                max: 100,
                ticks: { callback: (value) => value + "%" }
              }
            }
          }}
        />
      </div>
      <div
        className="chart-container hover-effect card-animation"
        style={{ animationDelay: "0.5s" }}
      >
        <h2 className="text-xl font-semibold mb-4 text-blue-600">
          Tồn kho sản phẩm
        </h2>
        <Doughnut data={inventoryData} options={chartOptions} />
      </div>
      <div
        className="chart-container hover-effect card-animation"
        style={{ animationDelay: "0.6s" }}
      >
        <h2 className="text-xl font-semibold mb-4 text-blue-600">
          Hiệu quả khuyến mãi
        </h2>
        <Line
          data={promotionData}
          options={{
            ...chartOptions,
            scales: {
              y: {
                beginAtZero: true,
                ticks: { callback: (value) => value + "%" }
              }
            }
          }}
        />
      </div>
      <div
        className="chart-container hover-effect card-animation"
        style={{ animationDelay: "0.7s" }}
      >
        <h2 className="text-xl font-semibold mb-4 text-blue-600">
          Hiệu suất thương hiệu
        </h2>
        <Bar
          data={brandPerformanceData}
          options={{
            ...chartOptions,
            scales: {
              y: {
                beginAtZero: true,
                ticks: { callback: (value) => value.toLocaleString() + " VNĐ" }
              }
            }
          }}
        />
      </div>
      <div
        className="chart-container hover-effect card-animation"
        style={{ animationDelay: "0.8s" }}
      >
        <h2 className="text-xl font-semibold mb-4 text-blue-600">
          Hoạt động người dùng
        </h2>
        <Line
          data={userActivityData}
          options={{ ...chartOptions, scales: { y: { beginAtZero: true } } }}
        />
      </div>
      <div
        className="chart-container hover-effect card-animation"
        style={{ animationDelay: "0.9s" }}
      >
        <h2 className="text-xl font-semibold mb-4 text-blue-600">
          Trạng thái tài khoản
        </h2>
        <Pie data={accountStatusData} options={chartOptions} />
      </div>
      <div
        className="chart-container hover-effect card-animation"
        style={{ animationDelay: "1.0s" }}
      >
        <h2 className="text-xl font-semibold mb-4 text-blue-600">
          Thanh toán và đối soát
        </h2>
        <Bar
          data={paymentReconcileData}
          options={{ ...chartOptions, scales: { y: { beginAtZero: true } } }}
        />
      </div>
      <div
        className="chart-container hover-effect card-animation"
        style={{ animationDelay: "1.1s" }}
      >
        <h2 className="text-xl font-semibold mb-4 text-blue-600">
          Đồng bộ đa kênh
        </h2>
        <Radar
          data={syncMultiChannelData}
          options={{
            ...chartOptions,
            scales: { r: { beginAtZero: true, max: 100 } }
          }}
        />
      </div>
      <div
        className="chart-container hover-effect card-animation"
        style={{ animationDelay: "1.2s" }}
      >
        <h2 className="text-xl font-semibold mb-4 text-blue-600">
          Tổng quan hiệu suất toàn website
        </h2>
        <Line
          data={overallPerformanceData}
          options={{
            ...chartOptions,
            scales: {
              y: {
                beginAtZero: true,
                max: 100,
                ticks: { callback: (value) => value + "%" }
              }
            }
          }}
        />
      </div>
    </div>
  );
};

export default ChartSection;
