import React from "react";
import {
  UserIcon,
  TruckIcon,
  MapPinIcon,
  XCircleIcon,
  ChartBarIcon,
  BellIcon
} from "@heroicons/react/24/outline";

const TabNavigation = ({ activeTab, onTabChange, isAnimating }) => {
  const tabs = [
    { id: "orders", label: "Danh sách đơn", icon: UserIcon },
    { id: "assign", label: "Phân công", icon: TruckIcon },
    { id: "tracking", label: "Theo dõi", icon: MapPinIcon },
    { id: "failure", label: "Thất bại", icon: XCircleIcon },
    { id: "stats", label: "Thống kê", icon: ChartBarIcon },
    { id: "advanced", label: "Nâng cao", icon: BellIcon }
  ];

  return (
    <div className="border-b border-gray-200 mb-6 bg-white rounded-t-lg">
      <nav className="-mb-px flex space-x-8">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => {
                onTabChange(tab.id);
                isAnimating(true); // Callback để set animation
              }}
              className={`flex items-center px-4 py-2 text-sm font-medium border-b-2 ${
                activeTab === tab.id
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              } transition-colors duration-200`}
            >
              <Icon className="h-4 w-4 mr-2" />
              {tab.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default TabNavigation;
