// src/Layout.js
import React, { useState } from "react";
import Sidebar from "./Sidebar"; // Đường dẫn đến file Sidebar (có thể cần điều chỉnh)
import Overview from "./components/Overview"; // Đường dẫn đến file Overview
import OrdersList from "./components/OrdersList"; // Đường dẫn đến file OrdersList

const Layout = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openMenus, setOpenMenus] = useState({}); // Để toggle submenu
  const [activeMenu, setActiveMenu] = useState("Trang Tổng Quan"); // Menu mặc định active
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);
  const toggleSubmenu = (menuName) => {
    setOpenMenus((prev) => ({ ...prev, [menuName]: !prev[menuName] }));
  };
  const handleSelectMenu = (menuName) => {
    setActiveMenu(menuName); // Cập nhật menu active
    // Đóng tất cả submenu nếu cần
    setOpenMenus({});
  };
  const handleCollapse = (collapsed) => setIsCollapsed(collapsed);

  // Render nội dung dựa trên activeMenu
  const renderContent = () => {
    switch (activeMenu) {
      case "Trang Tổng Quan":
        return <Overview />; // Hiển thị nội dung Trang Tổng Quan
      case "Quản lý Đơn hàng - Danh sách đơn hàng":
        return <OrdersList />; // Ví dụ cho submenu
      // Thêm case cho các menu/submenu khác
      default:
        return <div className="p-6">Chọn một menu để xem nội dung!</div>;
    }
  };

  return (
    <div className="flex">
      <Sidebar
        isOpen={isOpen}
        toggleSidebar={toggleSidebar}
        openMenus={openMenus}
        toggleSubmenu={toggleSubmenu}
        onCollapse={handleCollapse}
        onSelectMenu={handleSelectMenu}
        activeMenu={activeMenu}
      />
      <main className="flex-1 p-6 ml-0 md:ml-72 transition-all duration-300">
        {renderContent()}
      </main>
    </div>
  );
};

export default Layout;
