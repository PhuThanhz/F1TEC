import { useState } from 'react';
import {
  ArrowTrendingUpIcon,
  ExclamationTriangleIcon,
  BuildingOfficeIcon,
  UsersIcon,
  ChartPieIcon,
  RocketLaunchIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  Line,
} from "recharts";

export default function OverviewPage() {
  const departmentExecution = [
    { name: "Sales", value: 82, target: 85 },
    { name: "Marketing", value: 90, target: 88 },
    { name: "HR", value: 61, target: 75 },
    { name: "R&D", value: 58, target: 80 },
    { name: "Finance", value: 85, target: 82 },
  ];

  const strategyTrend = [
    { quarter: "Q1", value: 62, target: 65 },
    { quarter: "Q2", value: 66, target: 70 },
    { quarter: "Q3", value: 70, target: 75 },
    { quarter: "Q4", value: 68, target: 80 },
  ];

  const alerts = [
    {
      text: "R&D đang chậm tiến độ triển khai chiến lược sản phẩm lõi",
      severity: "high",
      department: "R&D"
    },
    {
      text: "Hai phòng ban có nguy cơ không đạt KPI chiến lược quý này",
      severity: "medium",
      department: "HR"
    },
    {
      text: "Cần bổ sung nguồn lực cho dự án dữ liệu và tích hợp hệ thống",
      severity: "medium",
      department: "IT"
    },
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-lg">
          <p className="text-slate-900 font-semibold text-xs mb-1">{payload[0].payload.quarter || payload[0].payload.name}</p>
          <p className="text-blue-600 text-xs font-medium">Thực tế: {payload[0].value}%</p>
          {payload[0].payload.target && (
            <p className="text-slate-500 text-xs">Mục tiêu: {payload[0].payload.target}%</p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg shadow-blue-500/30">
              <RocketLaunchIcon className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900">Tổng quan điều hành</h1>
          </div>
          <p className="text-slate-600 ml-12">Theo dõi hiệu suất và tiến độ thực thi chiến lược</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {[
            { title: "Công ty", value: "3", subtitle: "Tham gia chiến lược", icon: BuildingOfficeIcon, trend: "+12%", up: true, color: "blue" },
            { title: "Phòng ban", value: "12", subtitle: "Đang thực thi", icon: ChartPieIcon, trend: "+8%", up: true, color: "violet" },
            { title: "Nhân sự", value: "158", subtitle: "Có mục tiêu KPI", icon: UsersIcon, trend: "+23%", up: true, color: "emerald" },
            { title: "Mục tiêu", value: "240", subtitle: "Đang theo dõi", icon: ArrowTrendingUpIcon, trend: "-5%", up: false, color: "amber" },
          ].map((item, i) => (
            <KpiCard key={i} {...item} />
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Trend */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-semibold text-slate-900">Xu hướng hiệu suất chiến lược</h3>
                <p className="text-xs text-slate-500 mt-0.5">Theo dõi theo quý</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                  <span className="text-xs text-slate-600 font-medium">Thực tế</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full border-2 border-slate-300"></div>
                  <span className="text-xs text-slate-600 font-medium">Mục tiêu</span>
                </div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={strategyTrend}>
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis 
                  dataKey="quarter" 
                  stroke="#94a3b8"
                  style={{ fontSize: '11px', fontWeight: 500 }}
                  tickLine={false}
                />
                <YAxis 
                  stroke="#94a3b8"
                  style={{ fontSize: '11px', fontWeight: 500 }}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#3b82f6"
                  strokeWidth={2.5}
                  fill="url(#areaGrad)"
                />
                <Line
                  type="monotone"
                  dataKey="target"
                  stroke="#cbd5e1"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Status */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-shadow">
            <h3 className="text-base font-semibold text-slate-900 mb-4">Trạng thái chiến lược</h3>
            <div className="space-y-4">
              {[
                { label: "Đạt tiến độ", value: 72, color: "#3b82f6", count: "173" },
                { label: "Gặp rủi ro", value: 18, color: "#f59e0b", count: "43" },
                { label: "Quá hạn", value: 6, color: "#ef4444", count: "14" },
                { label: "Hoàn tất", value: 14, color: "#10b981", count: "34" },
              ].map((item, i) => (
                <div key={i} className="group hover:bg-slate-50 p-3 rounded-lg transition-colors -mx-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-xs font-medium text-slate-700">{item.label}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-slate-500">{item.count} mục tiêu</span>
                      <span className="text-sm font-bold text-slate-900">{item.value}%</span>
                    </div>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${item.value}%`, backgroundColor: item.color }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Department Performance */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-shadow mb-6">
          <div className="mb-4">
            <h3 className="text-base font-semibold text-slate-900">Hiệu suất theo phòng ban</h3>
            <p className="text-xs text-slate-500 mt-0.5">So sánh với mục tiêu đề ra</p>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={departmentExecution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis 
                dataKey="name" 
                stroke="#94a3b8"
                style={{ fontSize: '11px', fontWeight: 600 }}
                tickLine={false}
              />
              <YAxis 
                stroke="#94a3b8"
                style={{ fontSize: '11px', fontWeight: 500 }}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="value" 
                fill="#3b82f6"
                radius={[6, 6, 0, 0]}
                maxBarSize={50}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Alerts */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2 bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-md shadow-red-500/30">
              <ExclamationTriangleIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900">Cảnh báo điều hành</h3>
              <p className="text-xs text-slate-500">Vấn đề cần xử lý ưu tiên</p>
            </div>
          </div>
          <div className="space-y-3">
            {alerts.map((alert, index) => (
              <div 
                key={index} 
                className={`rounded-xl p-4 border transition-all hover:shadow-md ${
                  alert.severity === 'high' 
                    ? 'bg-red-50 border-red-200 hover:border-red-300' 
                    : 'bg-amber-50 border-amber-200 hover:border-amber-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold ${
                    alert.severity === 'high' ? 'bg-red-500 text-white' : 'bg-amber-500 text-white'
                  }`}>
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className={`inline-block px-2.5 py-1 rounded-lg text-xs font-semibold uppercase mb-2 ${
                      alert.severity === 'high' 
                        ? 'bg-red-100 text-red-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}>
                      {alert.department}
                    </div>
                    <p className="text-sm text-slate-700 font-medium leading-relaxed">{alert.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ title, value, subtitle, icon: Icon, trend, up, color }) {
  const colorStyles = {
    blue: {
      bg: "bg-blue-50",
      icon: "bg-gradient-to-br from-blue-500 to-blue-600",
      text: "text-blue-600"
    },
    emerald: {
      bg: "bg-emerald-50",
      icon: "bg-gradient-to-br from-emerald-500 to-emerald-600",
      text: "text-emerald-600"
    },
    violet: {
      bg: "bg-violet-50",
      icon: "bg-gradient-to-br from-violet-500 to-violet-600",
      text: "text-violet-600"
    },
    amber: {
      bg: "bg-amber-50",
      icon: "bg-gradient-to-br from-amber-500 to-amber-600",
      text: "text-amber-600"
    }
  };

  const style = colorStyles[color];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 group">
      <div className="flex items-center justify-between mb-4">
        <div className={`${style.icon} p-2.5 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${
          up ? 'text-emerald-700 bg-emerald-50' : 'text-red-700 bg-red-50'
        }`}>
          {trend}
        </div>
      </div>
      <div className="space-y-1">
        <div className="text-3xl font-bold text-slate-900">{value}</div>
        <p className="text-sm font-medium text-slate-600">{title}</p>
        <p className={`text-xs font-medium ${style.text}`}>{subtitle}</p>
      </div>
    </div>
  );
}