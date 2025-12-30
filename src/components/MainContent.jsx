// src/components/MainContent.js - Fixed with Sidebar margin
import React, { useEffect, useState } from "react";

export default function MainContent({ 
  children,
  isSidebarCollapsed = false 
}) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => setIsMobile(window.innerWidth < 768);
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  // ✅ Tính margin-left dựa vào trạng thái sidebar
  const sidebarWidth = isSidebarCollapsed ? "md:ml-20" : "md:ml-72";

  return (
    <div
      className={`
        flex-1
        transition-all duration-500 ease-out
        ${sidebarWidth}
        pt-16 md:pt-20
        px-4 md:px-6
        bg-gradient-to-br from-gray-900 via-gray-800 to-black
        min-h-screen
        relative
        overflow-hidden
      `}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 20px,
              rgba(234, 179, 8, 0.1) 20px,
              rgba(234, 179, 8, 0.1) 40px
            )`,
          }}
        />
      </div>

      <main className="relative z-10 w-full">
        {children ? (
          <div className="w-full">{children}</div>
        ) : (
          <div className="animate-pulse space-y-4">
            <div className="h-6 bg-gray-700/50 rounded w-3/4"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-700/50 rounded w-full"></div>
              <div className="h-4 bg-gray-700/50 rounded w-5/6"></div>
              <div className="h-4 bg-gray-700/50 rounded w-2/3"></div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}