import { Link, useLocation } from "react-router-dom";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

/**
 * SidebarItem component - Racing Theme
 * - Multi-level menu với racing style
 * - Highlight màu vàng đỏ thay vì xanh dương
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
  const currentPath = location.pathname.toLowerCase();

  // ============================
  // ✅ Active logic
  // ============================
  const isItemActive = (() => {
    const checkSubmenusActive = (submenus) => {
      return submenus.some((sub) => {
        if (!sub.path) return false;
        const subPath = sub.path.toLowerCase();
        const exactMatch = currentPath === subPath;
        const deepMatch = sub.submenus
          ? checkSubmenusActive(sub.submenus)
          : false;
        return exactMatch || deepMatch;
      });
    };

    if (hasSubmenus) {
      const isSubmenuActive = checkSubmenusActive(item.submenus);
      const isParentActive =
        item.path && currentPath === item.path.toLowerCase();
      return isParentActive || isSubmenuActive || isMenuOpen;
    }

    return item.path && currentPath === item.path.toLowerCase();
  })();

  // ============================
  // 🔧 Event handler
  // ============================
  const handleToggleMenu = () => {
    toggleSubmenu(item.name, level === 1);
  };

  // ============================
  // 🧩 Style helpers
  // ============================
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
    ? hasSubmenus && !item.submenus.some((sub) => currentPath === sub.path?.toLowerCase())
      ? "bg-yellow-500/10 text-yellow-400 font-semibold shadow-sm border-l-4 border-yellow-500"
      : "bg-gradient-to-r from-yellow-500/20 via-red-500/10 to-yellow-500/10 text-yellow-300 shadow-sm border-l-4 border-yellow-500"
    : "text-gray-300 hover:bg-white/5 hover:text-yellow-400 hover:shadow-sm";

  // ============================
  // 🔽 Render: menu có submenu
  // ============================
  if (hasSubmenus) {
    return (
      <div className={`${getIndentClass()} group relative`}>
        <button
          onClick={handleToggleMenu}
          className={`${baseClasses} ${activeClasses} relative overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900`}
          aria-expanded={isMenuOpen}
          aria-haspopup="true"
        >
          {/* Hover overlay - Racing style */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500/10 to-transparent group-hover:opacity-100 opacity-0 transition-opacity duration-200 rounded-xl pointer-events-none" />

          {/* Icon (level 1) */}
          {item.icon && level === 1 && (
            <div className="relative z-10 flex-shrink-0">
              <item.icon
                className={`w-5 h-5 transition-colors duration-200 ${
                  isCollapsed ? "" : "mr-3"
                } ${
                  isItemActive
                    ? "text-yellow-400"
                    : "text-gray-400 group-hover:text-yellow-400"
                }`}
              />
            </div>
          )}

          {/* Label + mũi tên */}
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
                    ? "text-yellow-400"
                    : "text-gray-400 group-hover:text-yellow-400"
                }`}
              />
            </>
          )}

          {/* Thanh viền trái khi active - Racing colors */}
          {isItemActive && (
            <div className="absolute -left-1 top-0 bottom-0 w-1 bg-gradient-to-b from-yellow-400 via-red-500 to-yellow-500 rounded-r-full shadow-sm" />
          )}
        </button>

        {/* Submenu */}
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
            <div className="mt-1.5 space-y-1 border-l-2 border-yellow-500/20 ml-2 pl-3">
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

  // ============================
  // 🔹 Render: menu không có submenu
  // ============================
  return (
    <div className={`${getIndentClass()} group relative`}>
      <Link
        to={item.path}
        onClick={onNavigate}
        className={`${baseClasses} ${activeClasses} relative overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900`}
      >
        {/* Hover overlay - Racing style */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500/10 to-transparent group-hover:opacity-100 opacity-0 transition-opacity duration-200 rounded-xl pointer-events-none" />

        {/* Icon */}
        {item.icon && level === 1 && (
          <div className="relative z-10 flex-shrink-0">
            <item.icon
              className={`w-5 h-5 transition-colors duration-200 ${
                isCollapsed ? "" : "mr-3"
              } ${
                isItemActive
                  ? "text-yellow-400"
                  : "text-gray-400 group-hover:text-yellow-400"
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

        {/* Badge - Racing colors */}
        {!isCollapsed && item.badge && (
          <span
            className={`relative z-10 ml-2 px-2 py-1 text-xs font-medium rounded-full shadow-sm ${
              item.badge.color === "success"
                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                : item.badge.color === "warning"
                ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                : item.badge.color === "error"
                ? "bg-red-500/20 text-red-400 border border-red-500/30"
                : "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
            }`}
          >
            {item.badge.text}
          </span>
        )}

        {/* Active indicators - Racing colors */}
        {isItemActive && (
          <>
            <div className="absolute -left-1 top-0 bottom-0 w-1 bg-gradient-to-b from-yellow-400 via-red-500 to-yellow-500 rounded-r-full shadow-sm" />
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 via-red-500/5 to-transparent rounded-xl" />
          </>
        )}
      </Link>
    </div>
  );
};

export default SidebarItem;