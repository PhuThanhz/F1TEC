// src/components/MainContent.js
import React from "react";

const MainContent = ({
  isSidebarOpen,
  isSidebarCollapsed,
  toggleSidebar,
  children
}) => {
  // Điều chỉnh width chính xác: w-80 = 320px -> ml-80; w-20 = 80px -> ml-20
  const sidebarWidth = isSidebarCollapsed ? "md:ml-20" : "md:ml-80";
  // Trên mobile, nếu sidebar open thì không cần margin (overlay), còn desktop luôn có margin
  const marginLeft =
    isSidebarOpen && !window.innerWidth >= 768 ? "ml-0" : sidebarWidth;

  return (
    <div
      className={`transition-all duration-500 ease-out ${marginLeft} pt-24 md:pt-28 p-4 md:p-6 bg-gray-100 min-h-screen w-full z-0`} // Thêm z-0 để tránh overlap z-index với sidebar, tăng duration cho mượt hơn
    >
      <main className="w-full">
        {/* Chỉ render h2 nếu không có children, tránh chồng chéo */}
        {!children && (
          <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-4 md:mt-6">
            {" "}
            {/* Thêm mt-4 md:mt-6 cho tiêu đề mặc định */}
            Trang Tổng Quan
          </h2>
        )}
        <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-200 w-full max-w-none overflow-x-auto mt-4 md:mt-6">
          {" "}
          {/* Thêm mt-4 md:mt-6 cho div nội dung */}
          {children || (
            <p className="text-gray-600 text-base">
              Chào mừng bạn đến với hệ thống quản lý. Chọn một module từ sidebar
              để bắt đầu.
            </p>
          )}
        </div>
      </main>
    </div>
  );
};

export default MainContent;
