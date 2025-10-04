import { Link, useLocation } from "react-router-dom";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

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

  // ✅ Active logic hỗ trợ multi-level (giữ nguyên nhưng tinh chỉnh match logic)
  const isItemActive = (() => {
    if (!item.path) return false;

    const currentPath = location.pathname.toLowerCase();
    const itemPath = item.path.toLowerCase();

    if (hasSubmenus) {
      // Parent active nếu currentPath startsWith parent path HOẶC any sub (recursive)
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

    // Leaf item: exact hoặc startsWith cho consistency
    return currentPath.startsWith(itemPath);
  })();

  const getTextStyle = () => {
    if (level === 1) return "text-sm font-medium"; // Tăng font-weight cho top-level
    if (level === 2) return "text-sm font-normal";
    return "text-xs font-normal";
  };

  const getIndentClass = () => {
    if (level === 1) return "";
    if (level === 2) return "ml-6"; // Giản hóa indent, chỉ ml cho level 2+
    return `ml-${Math.min(level * 3, 12)}`; // Cap indent max để tránh overflow deep levels
  };

  const getItemPadding = () => {
    if (isCollapsed && level === 1) return "p-3"; // Collapsed: square padding
    if (level === 1) return "px-4 py-3"; // Tăng padding cho top-level
    if (level === 2) return "px-8 py-2.5"; // Indent + padding cho level 2
    return "px-8 py-2"; // Consistent cho deeper
  };

  const baseClasses = `
    flex items-center w-full rounded-xl transition-all duration-200 ease-out
    ${getItemPadding()}
    ${getTextStyle()}
    ${isCollapsed && level === 1 ? "justify-center" : "justify-start"}
    cursor-pointer
  `;

  // Cải thiện active/hover: subtle gradient, better contrast
  const activeClasses = isItemActive
    ? "bg-gradient-to-r from-blue-50 via-blue-50 to-indigo-50 text-blue-800 shadow-sm border-l-4 border-blue-500/80"
    : "text-gray-600 hover:bg-gray-50/50 hover:text-blue-700 hover:shadow-sm";

  // Render menu có submenu (hỗ trợ recursive)
  if (hasSubmenus) {
    return (
      <div className={`${getIndentClass()} group relative`}>
        <button
          onClick={() => toggleSubmenu(item.name, level === 1)}
          className={`${baseClasses} ${activeClasses} relative overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-100`}
          aria-expanded={isMenuOpen}
          aria-haspopup="true"
        >
          {/* Subtle hover overlay - điều chỉnh opacity thấp hơn để tránh che */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:opacity-100 opacity-0 transition-opacity duration-200 rounded-xl pointer-events-none" />

          {/* Icon chỉ cho level 1, và luôn show nếu collapsed */}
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

          {/* Active indicator: thin left border - di chuyển ra ngoài để tránh overlap */}
          {isItemActive && (
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-indigo-600 rounded-r-full" />
          )}
        </button>

        {/* Submenu với smooth slide-down animation */}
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
            <div className="mt-1.5 space-y-1 border-l-2 border-gray-200/30 ml-2 pl-3">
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

  // Render leaf menu (không có submenu)
  return (
    <div className={`${getIndentClass()} group relative`}>
      <Link
        to={item.path}
        onClick={onNavigate}
        className={`${baseClasses} ${activeClasses} relative overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-100`}
      >
        {/* Subtle hover overlay - điều chỉnh opacity thấp hơn để tránh che */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:opacity-100 opacity-0 transition-opacity duration-200 rounded-xl pointer-events-none" />

        {/* Icon chỉ cho level 1 */}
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

        {!isCollapsed && (
          <span className="relative z-10 flex-1 truncate transition-colors duration-200 min-w-0">
            {item.name}
          </span>
        )}

        {/* Cải thiện badge: smaller, better colors */}
        {!isCollapsed && item.badge && (
          <span
            className={`relative z-10 ml-2 px-2 py-1 text-xs font-medium rounded-full shadow-sm ${
              item.badge.color === "success"
                ? "bg-green-100 text-green-700"
                : item.badge.color === "warning"
                ? "bg-yellow-100 text-yellow-700"
                : item.badge.color === "error"
                ? "bg-red-100 text-red-700"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {item.badge.text}
          </span>
        )}

        {/* Active indicators: left bar + subtle bg - adjust left bar to 0 để khớp border */}
        {isItemActive && (
          <>
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-indigo-600 rounded-r-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-50/30 to-indigo-50/30 rounded-xl" />
          </>
        )}
      </Link>
    </div>
  );
};

export default SidebarItem;
