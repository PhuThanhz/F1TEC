import React, { useState } from "react";
import { Overview, Transportation, CODManagement, Packaging } from "./index";
import { FaHome, FaTruck, FaMoneyBillWave, FaBox } from "react-icons/fa"; // Icons cho tabs

const TransportationPage = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return <Overview />;
      case "transportation":
        return <Transportation />;
      case "cod":
        return <CODManagement />;
      case "packaging":
        return <Packaging />;
      default:
        return <Overview />;
    }
  };

  return (
    <div className="transportation-page p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Quản Lý Vận Chuyển</h1>

      {/* Tabs Navigation */}
      <div className="mb-6">
        <nav className="flex space-x-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab("overview")}
            className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-1 ${
              activeTab === "overview"
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            <FaHome /> Tổng Quan
          </button>
          <button
            onClick={() => setActiveTab("transportation")}
            className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-1 ${
              activeTab === "transportation"
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            <FaTruck /> Vận Chuyển
          </button>
          <button
            onClick={() => setActiveTab("cod")}
            className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-1 ${
              activeTab === "cod"
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            <FaMoneyBillWave /> Thu Hộ
          </button>
          <button
            onClick={() => setActiveTab("packaging")}
            className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-1 ${
              activeTab === "packaging"
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            <FaBox /> Đóng Gói
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      <div>{renderTabContent()}</div>
    </div>
  );
};

export default TransportationPage;
