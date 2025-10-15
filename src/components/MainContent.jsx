// src/components/MainContent.js
import React, { useState, useEffect } from "react";

const MainContent = ({
  isSidebarOpen,
  isSidebarCollapsed,
  toggleSidebar,
  children
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => setIsMobile(window.innerWidth < 768);
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const sidebarWidth = isSidebarCollapsed ? "md:ml-20" : "md:ml-80";
  const marginLeft = isMobile && isSidebarOpen ? "ml-0" : sidebarWidth;

  // Skeleton loader nếu children rỗng (UX mượt khi loading)
  const renderSkeleton = () => (
    <div className="animate-pulse space-y-4">
      <div className="h-6 bg-gray-200 rounded w-3/4"></div>
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        <div className="h-4 bg-gray-200 rounded w-2/3"></div>
      </div>
    </div>
  );

  return (
    <div
      className={`transition-all duration-500 ease-out ${marginLeft} pt-12 md:pt-16 p-4 md:p-6 bg-gray-100 min-h-screen w-full z-0`} // Giảm pt- thêm tí nữa (từ 16/20 xuống 12/16) để gán sát lên cao hơn, ngang bằng sidebar hoàn hảo
    >
      <main className="w-full">
        {!children && (
          <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-1 md:mt-2">
            {" "}
            {/* Giảm mt- thêm để title sát hơn */}
            Trang Tổng Quan
          </h2>
        )}
        <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-200 w-full max-w-none overflow-x-auto mt-2 md:mt-4">
          {" "}
          {/* Giảm mt- cho card sát hơn */}
          {children || renderSkeleton()}
        </div>
      </main>
    </div>
  );
};

export default MainContent;
