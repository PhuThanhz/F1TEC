import React, { useState } from "react";

// Import components
import TabNavigation from "../components/analytics/TabNavigation";
import RevenueTab from "../components/analytics/RevenueTab";
import CustomersTab from "../components/analytics/CustomersTab";
import SellersTab from "../components/analytics/SellersTab";
import MarketingTab from "../components/analytics/MarketingTab";
import InventoryTab from "../components/analytics/InventoryTab";
import AdvancedTab from "../components/analytics/AdvancedTab";

const AnalyticsPage = () => {
  const [activeTab, setActiveTab] = useState("revenue");

  const tabs = [
    { id: "revenue", label: "Doanh thu & Giao dịch" },
    { id: "customers", label: "Khách hàng" },
    { id: "sellers", label: "Nhà bán hàng" },
    { id: "marketing", label: "Marketing & Chuyển đổi" },
    { id: "inventory", label: "Hàng tồn & Logistics" },
    { id: "advanced", label: "Nâng cao" }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "revenue":
        return <RevenueTab />;
      case "customers":
        return <CustomersTab />;
      case "sellers":
        return <SellersTab />;
      case "marketing":
        return <MarketingTab />;
      case "inventory":
        return <InventoryTab />;
      case "advanced":
        return <AdvancedTab />;
      default:
        return null;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <TabNavigation
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
      {/* Tab Content */}
      <div className="pt-4">{renderTabContent()}</div>
    </div>
  );
};

export default AnalyticsPage;
