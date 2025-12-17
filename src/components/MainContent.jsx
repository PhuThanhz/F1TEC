// ✅ src/components/MainContent.js
import React, { useState, useEffect } from "react";

export default function MainContent({
  isSidebarOpen,
  isSidebarCollapsed,
  toggleSidebar,
  children
}) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => setIsMobile(window.innerWidth < 768);
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const sidebarWidth = isSidebarCollapsed ? "md:ml-20" : "md:ml-80";
  const marginLeft = isMobile && isSidebarOpen ? "ml-0" : sidebarWidth;

  return (
    <div
      className={`transition-all duration-500 ease-out ${marginLeft} pt-12 md:pt-16 px-4 md:px-6 bg-gray-100 min-h-screen w-full`}
    >
      <main className="w-full">
        {/* ✅ Render trực tiếp children (không check !children) */}
        {children ? (
          <div className="w-full">{children}</div>
        ) : (
          <div className="animate-pulse space-y-4">
            <div className="h-6 bg-gray-200 rounded w-3/4"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
