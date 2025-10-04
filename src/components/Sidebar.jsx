import { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import SidebarItem from "./SidebarItem";
import {
  Bars3Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  BellIcon,
  Cog6ToothIcon,
  QuestionMarkCircleIcon
} from "@heroicons/react/24/outline";
import menuItems from "../config/menuItems";
import { Scrollbar } from "react-scrollbars-custom";

const Sidebar = ({ isOpen, toggleSidebar, onCollapse }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [openMenus, setOpenMenus] = useState({});
  const location = useLocation();

  // ✨ TỐI ƯU: Tự động mở tất cả menu ancestors chứa route hiện tại (hỗ trợ multi-level)
  useEffect(() => {
    const currentPath = location.pathname.toLowerCase();
    const newOpenMenus = {};

    // Hàm đệ quy tìm và mở tất cả parents/ancestors
    const openActiveAncestors = (items, currentOpens = {}) => {
      items.forEach((item) => {
        if (item.submenus) {
          const hasActiveSub = item.submenus.some(
            (sub) =>
              currentPath.startsWith(sub.path.toLowerCase()) ||
              (sub.submenus &&
                openActiveAncestors([sub], currentOpens)[sub.name])
          );
          if (hasActiveSub) {
            currentOpens[item.name] = true;
            openActiveAncestors(item.submenus, currentOpens); // Đệ quy
          }
        } else if (currentPath.startsWith(item.path.toLowerCase())) {
          // Nếu là leaf item, mở parent nếu cần (nhưng logic trên đã cover)
        }
      });
      return currentOpens;
    };

    const activeOpens = openActiveAncestors(menuItems);
    setOpenMenus(activeOpens);
  }, [location.pathname]);

  // ✨ CẢI TIẾN: Memoize handler để tránh re-render không cần thiết
  const handleCollapse = useCallback(() => {
    const newCollapsed = !isCollapsed;
    setIsCollapsed(newCollapsed);
    if (onCollapse) onCollapse(newCollapsed);

    // ✨ ĐÓNG TẤT CẢ MENU KHI COLLAPSE
    if (newCollapsed) {
      setOpenMenus({});
    }
  }, [isCollapsed, onCollapse]);

  // ✨ FIX LỖI CLICK SUBMENU: Toggle với closeOthers tùy theo level (top-level: close all others; nested: chỉ toggle, giữ parent open)
  const toggleSubmenu = useCallback((menuName, closeOthers = true) => {
    setOpenMenus((prev) => {
      const newOpenMenus = { ...prev };

      if (newOpenMenus[menuName]) {
        // Đóng menu hiện tại
        delete newOpenMenus[menuName];
      } else {
        // Mở menu này
        newOpenMenus[menuName] = true;
        // Nếu là top-level, đóng tất cả các menu khác (accordion style)
        if (closeOthers) {
          Object.keys(newOpenMenus).forEach((key) => {
            if (key !== menuName) delete newOpenMenus[key];
          });
        }
        // Nested: không close others, cho phép mở sub trong cùng branch
      }

      return newOpenMenus;
    });
  }, []);

  // ✨ CẢI TIẾN: Handler navigate với debounce cho mobile
  const handleNavigate = useCallback(() => {
    // Đóng sidebar trên mobile khi navigate
    if (window.innerWidth < 768 && toggleSidebar) {
      toggleSidebar();
    }
  }, [toggleSidebar]);

  const renderMenuContent = useCallback(
    () => (
      <div className="space-y-1">
        {menuItems.map((item, index) => (
          <div key={item.name || index}>
            <SidebarItem
              item={item}
              isCollapsed={isCollapsed}
              openMenus={openMenus}
              toggleSubmenu={toggleSubmenu}
              onNavigate={handleNavigate}
              level={1} // Bắt đầu từ level 1
            />
          </div>
        ))}
      </div>
    ),
    [isCollapsed, openMenus, toggleSubmenu, handleNavigate]
  );

  // ✨ THÊM MỚI: Keydown handler cho accessibility (ESC đóng sidebar mobile)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen && window.innerWidth < 768) {
        toggleSidebar();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      return () => document.removeEventListener("keydown", handleKeyDown);
    }
  }, [isOpen, toggleSidebar]);

  return (
    <>
      {/* Mobile Overlay với backdrop blur */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 md:hidden"
          onClick={toggleSidebar}
          aria-hidden="true"
        />
      )}

      <div
        className={`fixed top-0 left-0 h-full bg-white text-gray-800 shadow-xl transform ${
          isOpen ? (isCollapsed ? "w-20" : "w-72") : "-translate-x-full"
        } transition-all duration-300 ease-out mt-20 z-50 md:translate-x-0 overflow-hidden border-r border-gray-200`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="flex flex-col h-full">
          {/* Header với gradient subtle */}
          <div className="px-4 py-4 border-b border-gray-100 bg-gradient-to-b from-white to-gray-50/50">
            {!isCollapsed ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-md ring-1 ring-blue-100/50">
                      <svg
                        className="w-5 h-5 text-white drop-shadow-sm"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-gray-900 tracking-tight">
                      Lotus Panel
                    </h2>
                    <p className="text-xs text-gray-500 font-medium">v2.0.1</p>
                  </div>
                </div>

                <button
                  onClick={handleCollapse}
                  className="p-2 rounded-xl hover:bg-gray-100/80 transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  aria-label="Thu gọn sidebar"
                  aria-expanded={!isCollapsed}
                >
                  <ChevronLeftIcon className="w-5 h-5 text-gray-600 transition-colors duration-200" />
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center space-y-3 pt-2">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-md ring-1 ring-blue-100/50">
                    <svg
                      className="w-5 h-5 text-white drop-shadow-sm"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                </div>

                <button
                  onClick={handleCollapse}
                  className="p-2 rounded-xl hover:bg-gray-100/80 transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  aria-label="Mở rộng sidebar"
                >
                  <ChevronRightIcon className="w-5 h-5 text-gray-600 transition-colors duration-200" />
                </button>
              </div>
            )}
          </div>

          {/* Menu Items với improved scrollbar */}
          <div className="flex-1 overflow-hidden">
            {!isCollapsed ? (
              <Scrollbar
                style={{ height: "100%" }}
                className="px-3 py-4"
                trackYProps={{
                  style: {
                    position: "absolute",
                    background: "transparent",
                    width: "4px",
                    right: "4px",
                    top: "8px",
                    bottom: "8px",
                    borderRadius: "4px"
                  }
                }}
                thumbYProps={{
                  style: {
                    background: "rgba(156, 163, 175, 0.6)",
                    borderRadius: "4px",
                    width: "4px",
                    cursor: "pointer",
                    transition: "background 0.2s ease"
                  }
                }}
                thumbYHoverProps={{
                  style: {
                    background: "rgba(107, 114, 128, 0.8)"
                  }
                }}
                noScrollY={!isOpen}
              >
                {renderMenuContent()}
              </Scrollbar>
            ) : (
              <div className="px-2 py-4 overflow-y-auto custom-scrollbar-thin">
                {renderMenuContent()}
              </div>
            )}
          </div>

          {/* Footer Quick Actions với icons animated */}
          {!isCollapsed && (
            <div className="px-3 py-3 border-t border-gray-100 bg-gradient-to-t from-gray-50 to-white/80">
              <div className="flex items-center gap-2">
                <button
                  className="flex-1 p-3 rounded-xl hover:bg-white/80 transition-all duration-200 group hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-50"
                  title="Cài đặt"
                  aria-label="Cài đặt"
                >
                  <Cog6ToothIcon className="w-5 h-5 text-gray-600 group-hover:text-blue-600 mx-auto transition-colors duration-200" />
                </button>
                <button
                  className="flex-1 p-3 rounded-xl hover:bg-white/80 transition-all duration-200 group relative hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-50"
                  title="Thông báo"
                  aria-label="Thông báo"
                >
                  <BellIcon className="w-5 h-5 text-gray-600 group-hover:text-blue-600 mx-auto transition-colors duration-200" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white shadow-sm animate-pulse"></span>
                </button>
                <button
                  className="flex-1 p-3 rounded-xl hover:bg-white/80 transition-all duration-200 group hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-50"
                  title="Trợ giúp"
                  aria-label="Trợ giúp"
                >
                  <QuestionMarkCircleIcon className="w-5 h-5 text-gray-600 group-hover:text-blue-600 mx-auto transition-colors duration-200" />
                </button>
              </div>
            </div>
          )}
        </div>

        <style jsx>{`
          .custom-scrollbar-thin::-webkit-scrollbar {
            width: 3px;
          }
          .custom-scrollbar-thin::-webkit-scrollbar-track {
            background: transparent;
          }
          .custom-scrollbar-thin::-webkit-scrollbar-thumb {
            background: rgba(156, 163, 175, 0.5);
            border-radius: 3px;
          }
          .custom-scrollbar-thin::-webkit-scrollbar-thumb:hover {
            background: rgba(107, 114, 128, 0.7);
          }
        `}</style>
      </div>
    </>
  );
};

export default Sidebar;
