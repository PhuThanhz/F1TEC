import { Link, useLocation } from "react-router-dom";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

/**
 * SidebarItem component - Japanese Style
 * - Hỗ trợ menu nhiều cấp (multi-level)
 * - Highlight item đang active
 * - Tự động mở/đóng submenu
 */
const SidebarItem = ({
  item,
  isCollapsed,
  openMenus,
  toggleSubmenu,
  level = 1,
  onNavigate
}) => {
  const location = useLocation();

  const hasSubmenus = item.submenus?.length > 0;
  const isMenuOpen = openMenus[item.name];

  // ✅ Active logic: xác định menu đang active (kể cả submenu nhiều cấp)
  const isItemActive = (() => {
    if (!item.path) return false;

    const currentPath = location.pathname.toLowerCase();
    const itemPath = item.path.toLowerCase();

    if (hasSubmenus) {
      return (
        currentPath.startsWith(itemPath) ||
        item.submenus.some((sub) => {
          const subPath = sub.path.toLowerCase();
          return (
            currentPath.startsWith(subPath) ||
            (sub.submenus &&
              sub.submenus.some((deepSub) =>
                currentPath.startsWith(deepSub.path.toLowerCase())
              ))
          );
        })
      );
    }

    return currentPath.startsWith(itemPath);
  })();

  // 🧩 Style helpers — căn chỉnh font và khoảng cách theo level
  const getTextStyle = () => {
    if (level === 1) return "text-sm font-medium";
    if (level === 2) return "text-sm font-normal";
    return "text-xs font-normal";
  };

  const getIndentClass = () => {
    if (level === 1) return "";
    if (level === 2) return "ml-6";
    return `ml-${Math.min(level * 4, 12)}`;
  };

  const getItemPadding = () => {
    if (isCollapsed && level === 1) return "p-3";
    if (level === 1) return "px-4 py-3";
    if (level === 2) return "px-8 py-2.5";
    return "px-8 py-2";
  };

  const baseClasses = `
    flex items-center w-full rounded-xl transition-all duration-200 ease-out
    ${getItemPadding()}
    ${getTextStyle()}
    ${isCollapsed && level === 1 ? "justify-center" : "justify-start"}
    cursor-pointer
  `;

  const activeClasses = isItemActive
    ? "bg-gradient-to-r from-blue-50 via-cyan-50/50 to-blue-50/30 text-blue-700 shadow-sm border-l-4 border-blue-500"
    : "text-gray-600 hover:bg-blue-50/30 hover:text-blue-700 hover:shadow-sm";

  // =============================
  // Render menu có submenu
  // =============================
  if (hasSubmenus) {
    return (
      <div className={`${getIndentClass()} group relative`}>
        <button
          onClick={() => toggleSubmenu(item.name, level === 1)}
          className={`${baseClasses} ${activeClasses} relative overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-white`}
          aria-expanded={isMenuOpen}
          aria-haspopup="true"
        >
          {/* Hover overlay tinh tế */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-50/30 to-transparent group-hover:opacity-100 opacity-0 transition-opacity duration-200 rounded-xl pointer-events-none" />

          {/* Icon (level 1) */}
          {item.icon && level === 1 && (
            <div className="relative z-10 flex-shrink-0">
              <item.icon
                className={`w-5 h-5 transition-colors duration-200 ${
                  isCollapsed ? "" : "mr-3"
                } ${
                  isItemActive
                    ? "text-blue-600"
                    : "text-gray-400 group-hover:text-blue-500"
                }`}
              />
            </div>
          )}

          {/* Label và mũi tên (nếu không collapsed) */}
          {!isCollapsed && (
            <>
              <span className="relative z-10 flex-1 text-left truncate transition-colors duration-200 min-w-0">
                {item.name}
              </span>
              <ChevronDownIcon
                className={`relative z-10 w-4 h-4 transition-transform duration-300 ease-in-out flex-shrink-0 ${
                  isMenuOpen ? "rotate-180" : ""
                } ${
                  isItemActive
                    ? "text-blue-600"
                    : "text-gray-400 group-hover:text-blue-500"
                }`}
              />
            </>
          )}

          {/* Vạch highlight khi active */}
          {isItemActive && (
            <div className="absolute -left-1 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-cyan-500 to-blue-600 rounded-r-full shadow-sm" />
          )}
        </button>

        {/* Submenu hiển thị có animation */}
        {!isCollapsed && (
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              isMenuOpen
                ? "max-h-96 opacity-100 translate-y-0"
                : "max-h-0 opacity-0 -translate-y-2"
            }`}
            role="menu"
            aria-labelledby={`${item.name}-button`}
          >
            <div className="mt-1.5 space-y-1 border-l-2 border-blue-100/40 ml-2 pl-3">
              {item.submenus.map((sub) => (
                <SidebarItem
                  key={sub.name}
                  item={sub}
                  isCollapsed={isCollapsed}
                  openMenus={openMenus}
                  toggleSubmenu={toggleSubmenu}
                  level={level + 1}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // =============================
  // Render menu không có submenu
  // =============================
  return (
    <div className={`${getIndentClass()} group relative`}>
      <Link
        to={item.path}
        onClick={onNavigate}
        className={`${baseClasses} ${activeClasses} relative overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-white`}
      >
        {/* Hover overlay tinh tế */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-50/30 to-transparent group-hover:opacity-100 opacity-0 transition-opacity duration-200 rounded-xl pointer-events-none" />

        {/* Icon */}
        {item.icon && level === 1 && (
          <div className="relative z-10 flex-shrink-0">
            <item.icon
              className={`w-5 h-5 transition-colors duration-200 ${
                isCollapsed ? "" : "mr-3"
              } ${
                isItemActive
                  ? "text-blue-600"
                  : "text-gray-400 group-hover:text-blue-500"
              }`}
            />
          </div>
        )}

        {/* Label */}
        {!isCollapsed && (
          <span className="relative z-10 flex-1 truncate transition-colors duration-200 min-w-0">
            {item.name}
          </span>
        )}

        {/* Badge nhỏ (nếu có) */}
        {!isCollapsed && item.badge && (
          <span
            className={`relative z-10 ml-2 px-2 py-1 text-xs font-medium rounded-full shadow-sm ${
              item.badge.color === "success"
                ? "bg-green-50 text-green-700 border border-green-200"
                : item.badge.color === "warning"
                ? "bg-amber-50 text-amber-700 border border-amber-200"
                : item.badge.color === "error"
                ? "bg-red-50 text-red-700 border border-red-200"
                : "bg-blue-50 text-blue-700 border border-blue-200"
            }`}
          >
            {item.badge.text}
          </span>
        )}

        {/* Active indicators */}
        {isItemActive && (
          <>
            <div className="absolute -left-1 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-cyan-500 to-blue-600 rounded-r-full shadow-sm" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-50/40 via-cyan-50/20 to-transparent rounded-xl" />
          </>
        )}
      </Link>
    </div>
  );
};

export default SidebarItem;
