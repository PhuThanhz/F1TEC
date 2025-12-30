// ✅ src/components/Sidebar.jsx - Racing Theme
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

  // 🔹 Mở/đóng submenu - ⭐ FIX: Chỉ đóng menu level 1 khác
  const toggleSubmenu = useCallback((menuName, isLevel1 = false) => {
    setOpenMenus((prev) => {
      const newOpenMenus = { ...prev };
      
      // Toggle menu này
      if (newOpenMenus[menuName]) {
        delete newOpenMenus[menuName];
      } else {
        newOpenMenus[menuName] = true;
        
        // ⭐ Nếu là level 1, đóng các menu level 1 khác
        if (isLevel1) {
          Object.keys(newOpenMenus).forEach((key) => {
            // Chỉ xóa các menu level 1 (menu cha không có dấu chấm)
            // Giữ lại menu level 2+ (có ký tự đặc biệt hoặc nested)
            if (key !== menuName && !key.includes(".")) {
              delete newOpenMenus[key];
            }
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
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
          onClick={toggleSidebar}
          aria-hidden="true"
        />
      )}

      {/* Sidebar chính - Racing Theme */}
      <div
        className={`fixed top-0 left-0 h-full bg-gradient-to-b from-gray-900 via-gray-900 to-black text-white shadow-2xl transform ${
          isOpen ? (isCollapsed ? "w-20" : "w-72") : "-translate-x-full"
        } transition-all duration-300 ease-out mt-20 z-50 md:translate-x-0 overflow-hidden border-r-2 border-yellow-500/30`}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Racing stripes background */}
        <div className="absolute inset-0 opacity-5 overflow-hidden pointer-events-none">
          <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 10px,
              rgba(234, 179, 8, 0.1) 10px,
              rgba(234, 179, 8, 0.1) 20px
            )`
          }}></div>
        </div>

        {/* Left racing accent strip */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-yellow-400 via-red-500 to-yellow-400"></div>

        <div className="flex flex-col h-full relative z-10">
          {/* Header */}
          <div className="px-4 py-4 border-b border-yellow-500/20 bg-black/40 backdrop-blur-sm relative">
            {!isCollapsed ? (
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-red-500 rounded-xl blur-sm opacity-50"></div>
                    <div className="relative w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-xl ring-2 ring-yellow-500/50 p-2 hover:scale-105 transition-transform duration-300">
                      <img 
                        src="/LOGOFINAL.png" 
                        alt="Lotus Logo"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-white tracking-wide">
                      Lotus Grand Prix
                    </h2>
                    <p className="text-xs text-yellow-400 font-medium">
                      v2.0 · {role}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleCollapse}
                  className="p-2 rounded-xl hover:bg-white/10 transition-all duration-200 focus:outline-none border border-white/10"
                  aria-label="Thu gọn sidebar"
                >
                  <ChevronLeftIcon className="w-5 h-5 text-yellow-400" />
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center space-y-3 pt-2 relative z-10">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-red-500 rounded-xl blur-sm opacity-50"></div>
                  <div className="relative w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-xl ring-2 ring-yellow-500/50 p-2 hover:scale-105 transition-transform duration-300">
                    <img 
                      src="/LOGOFINAL.png" 
                      alt="Lotus Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
                <button
                  onClick={handleCollapse}
                  className="p-2 rounded-xl hover:bg-white/10 transition-all duration-200 border border-white/10"
                  aria-label="Mở rộng sidebar"
                >
                  <ChevronRightIcon className="w-5 h-5 text-yellow-400" />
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
                    background: "rgba(234, 179, 8, 0.4)",
                    borderRadius: "4px"
                  }
                }}
                thumbYHoverProps={{
                  style: { background: "rgba(234, 179, 8, 0.6)" }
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
            <div className="px-3 py-3 border-t border-yellow-500/20 bg-black/40 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <button
                  className="flex-1 p-3 rounded-xl hover:bg-white/10 transition-all duration-200 group border border-white/10"
                  title="Cài đặt"
                >
                  <Cog6ToothIcon className="w-5 h-5 text-gray-400 group-hover:text-yellow-400 mx-auto transition-colors" />
                </button>
                <button
                  className="flex-1 p-3 rounded-xl hover:bg-white/10 transition-all duration-200 group relative border border-white/10"
                  title="Thông báo"
                >
                  <BellIcon className="w-5 h-5 text-gray-400 group-hover:text-yellow-400 mx-auto transition-colors" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-br from-red-500 to-orange-500 rounded-full border-2 border-gray-900 animate-pulse"></span>
                </button>
                <button
                  className="flex-1 p-3 rounded-xl hover:bg-white/10 transition-all duration-200 group border border-white/10"
                  title="Trợ giúp"
                >
                  <QuestionMarkCircleIcon className="w-5 h-5 text-gray-400 group-hover:text-yellow-400 mx-auto transition-colors" />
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
            background: rgba(234, 179, 8, 0.4);
            border-radius: 3px;
          }
          .custom-scrollbar-thin::-webkit-scrollbar-thumb:hover {
            background: rgba(234, 179, 8, 0.6);
          }
        `}</style>
      </div>
    </>
  );
};

export default Sidebar;