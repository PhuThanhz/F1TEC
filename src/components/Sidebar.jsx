// ✅ src/components/Sidebar.jsx
import { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import SidebarItem from "./SidebarItem";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  BellIcon,
  Cog6ToothIcon,
  QuestionMarkCircleIcon
} from "@heroicons/react/24/outline";
import { MENU_BY_ROLE } from "../config/menuItems";
import { Scrollbar } from "react-scrollbars-custom";

const Sidebar = ({ isOpen, toggleSidebar, onCollapse }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [openMenus, setOpenMenus] = useState({});
  const location = useLocation();

  // 🔹 Lấy role từ localStorage, mặc định admin
  const [role, setRole] = useState(localStorage.getItem("userRole") || "admin");
  const currentMenu = MENU_BY_ROLE[role] || MENU_BY_ROLE.admin;

  // 🔹 Theo dõi sự thay đổi của role (khi login/logout)
  useEffect(() => {
    const handleStorageChange = () => {
      const newRole = localStorage.getItem("userRole") || "admin";
      setRole(newRole);
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // 🔹 Tự động mở menu theo đường dẫn hiện tại
  useEffect(() => {
    const currentPath = location.pathname.toLowerCase();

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
            openActiveAncestors(item.submenus, currentOpens);
          }
        }
      });
      return currentOpens;
    };

    const activeOpens = openActiveAncestors(currentMenu);
    setOpenMenus(activeOpens);
  }, [location.pathname, currentMenu]);

  // 🔹 Thu gọn / mở rộng sidebar
  const handleCollapse = useCallback(() => {
    const newCollapsed = !isCollapsed;
    setIsCollapsed(newCollapsed);
    if (onCollapse) onCollapse(newCollapsed);
    if (newCollapsed) setOpenMenus({});
  }, [isCollapsed, onCollapse]);

  // 🔹 Mở/đóng submenu
  const toggleSubmenu = useCallback((menuName, closeOthers = true) => {
    setOpenMenus((prev) => {
      const newOpenMenus = { ...prev };
      if (newOpenMenus[menuName]) delete newOpenMenus[menuName];
      else {
        newOpenMenus[menuName] = true;
        if (closeOthers) {
          Object.keys(newOpenMenus).forEach((k) => {
            if (k !== menuName) delete newOpenMenus[k];
          });
        }
      }
      return newOpenMenus;
    });
  }, []);

  // 🔹 Khi click menu trên mobile → auto đóng sidebar
  const handleNavigate = useCallback(() => {
    if (window.innerWidth < 768 && toggleSidebar) toggleSidebar();
  }, [toggleSidebar]);

  // 🔹 Render danh sách menu
  const renderMenuContent = useCallback(
    () => (
      <div className="space-y-1">
        {currentMenu.map((item, index) => (
          <div key={item.name || index}>
            <SidebarItem
              item={item}
              isCollapsed={isCollapsed}
              openMenus={openMenus}
              toggleSubmenu={toggleSubmenu}
              onNavigate={handleNavigate}
              level={1}
            />
          </div>
        ))}
      </div>
    ),
    [currentMenu, isCollapsed, openMenus, toggleSubmenu, handleNavigate]
  );

  // 🔹 Cho phép nhấn ESC để đóng sidebar trên mobile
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
      {/* Overlay cho mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 md:hidden"
          onClick={toggleSidebar}
          aria-hidden="true"
        />
      )}

      {/* Sidebar chính */}
      <div
        className={`fixed top-0 left-0 h-full bg-gradient-to-b from-white via-blue-50/20 to-cyan-50/30 text-gray-800 shadow-2xl transform ${
          isOpen ? (isCollapsed ? "w-20" : "w-72") : "-translate-x-full"
        } transition-all duration-300 ease-out mt-20 z-50 md:translate-x-0 overflow-hidden border-r-2 border-blue-100 rounded-tr-3xl rounded-br-3xl`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="px-4 py-4 border-b border-blue-100 bg-gradient-to-br from-blue-50/50 to-cyan-50/50 backdrop-blur-sm relative">
            {!isCollapsed ? (
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg ring-2 ring-blue-200/50">
                    <svg
                      className="w-5 h-5 text-white"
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
                  <div>
                    <h2 className="text-base font-light text-gray-900 tracking-wide">
                      Lotus Panel
                    </h2>
                    <p className="text-xs text-gray-500 font-light">
                      v2.0 · {role}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleCollapse}
                  className="p-2 rounded-xl hover:bg-blue-100/60 transition-all duration-200 focus:outline-none"
                  aria-label="Thu gọn sidebar"
                >
                  <ChevronLeftIcon className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center space-y-3 pt-2 relative z-10">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg ring-2 ring-blue-200/50">
                  <svg
                    className="w-5 h-5 text-white"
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
                <button
                  onClick={handleCollapse}
                  className="p-2 rounded-xl hover:bg-blue-100/60 transition-all duration-200"
                  aria-label="Mở rộng sidebar"
                >
                  <ChevronRightIcon className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            )}
          </div>

          {/* Menu chính */}
          <div className="flex-1 overflow-hidden">
            {!isCollapsed ? (
              <Scrollbar
                style={{ height: "100%" }}
                className="px-3 py-4"
                trackYProps={{
                  style: {
                    background: "transparent",
                    width: "4px",
                    right: "4px"
                  }
                }}
                thumbYProps={{
                  style: {
                    background: "rgba(59, 130, 246, 0.4)",
                    borderRadius: "4px"
                  }
                }}
                thumbYHoverProps={{
                  style: { background: "rgba(37, 99, 235, 0.6)" }
                }}
              >
                {renderMenuContent()}
              </Scrollbar>
            ) : (
              <div className="px-2 py-4 overflow-y-auto custom-scrollbar-thin">
                {renderMenuContent()}
              </div>
            )}
          </div>

          {/* Footer */}
          {!isCollapsed && (
            <div className="px-3 py-3 border-t border-blue-100 bg-gradient-to-t from-cyan-50/30 to-white/80 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <button
                  className="flex-1 p-3 rounded-xl hover:bg-blue-100/60 transition-all duration-200 group"
                  title="Cài đặt"
                >
                  <Cog6ToothIcon className="w-5 h-5 text-gray-600 group-hover:text-blue-600 mx-auto transition-colors" />
                </button>
                <button
                  className="flex-1 p-3 rounded-xl hover:bg-blue-100/60 transition-all duration-200 group relative"
                  title="Thông báo"
                >
                  <BellIcon className="w-5 h-5 text-gray-600 group-hover:text-blue-600 mx-auto transition-colors" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-br from-red-500 to-orange-500 rounded-full border-2 border-white animate-pulse"></span>
                </button>
                <button
                  className="flex-1 p-3 rounded-xl hover:bg-blue-100/60 transition-all duration-200 group"
                  title="Trợ giúp"
                >
                  <QuestionMarkCircleIcon className="w-5 h-5 text-gray-600 group-hover:text-blue-600 mx-auto transition-colors" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Custom scrollbar */}
        <style jsx>{`
          .custom-scrollbar-thin::-webkit-scrollbar {
            width: 3px;
          }
          .custom-scrollbar-thin::-webkit-scrollbar-thumb {
            background: rgba(59, 130, 246, 0.4);
            border-radius: 3px;
          }
          .custom-scrollbar-thin::-webkit-scrollbar-thumb:hover {
            background: rgba(37, 99, 235, 0.6);
          }
        `}</style>
      </div>
    </>
  );
};

export default Sidebar;
