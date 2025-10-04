import {
  UserCircleIcon,
  BellIcon,
  MagnifyingGlassIcon,
  Bars3Icon,
  ChevronDownIcon
} from "@heroicons/react/24/outline";
import { useState } from "react";

// Component Logo tùy chỉnh
const Logo = () => (
  <div className="flex items-center space-x-3 group cursor-pointer">
    <div className="relative">
      <div className="w-11 h-11 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-all duration-300 group-hover:scale-105 group-hover:rotate-3">
        <span
          className="text-white font-bold text-lg"
          style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 700 }}
        >
          LT
        </span>
      </div>
      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
    </div>
    <div className="hidden md:block">
      <span
        className="text-xl font-bold text-white tracking-tight"
        style={{
          fontFamily: "'Nunito', sans-serif",
          fontWeight: 700,
          letterSpacing: "-0.02em"
        }}
      >
        LTG Admin
      </span>
      <p
        className="text-xs text-blue-200 font-medium"
        style={{ letterSpacing: "0.02em" }}
      >
        Thanhphu v2.0
      </p>
    </div>
  </div>
);

const Header = ({ toggleSidebar }) => {
  const [notifications, setNotifications] = useState([
    { id: 1, message: "New order received", time: "10m ago", unread: true },
    { id: 2, message: "System update available", time: "1h ago", unread: true },
    { id: 3, message: "User profile updated", time: "2h ago", unread: false }
  ]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <header
      className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white shadow-xl fixed top-0 w-full z-30 backdrop-blur-md border-b border-white/10"
      style={{ fontFamily: "'Nunito', sans-serif" }}
    >
      <div className="container mx-auto py-3.5 px-4 md:px-6 flex justify-between items-center">
        {/* Phần bên trái: Toggle Sidebar + Logo */}
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleSidebar}
            className="p-2.5 hover:bg-white/10 rounded-xl transition-all duration-200 md:hidden backdrop-blur-sm border border-white/10 hover:border-white/20"
          >
            <Bars3Icon className="w-5 h-5" />
          </button>
          <Logo />
        </div>

        {/* Phần giữa: Thanh tìm kiếm */}
        <div className="hidden md:flex flex-1 max-w-xl mx-6">
          <div className="relative w-full group">
            <input
              type="text"
              placeholder="Tìm kiếm nhanh..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-2.5 pl-11 pr-4 rounded-2xl bg-white/95 text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 transition-all duration-200 shadow-sm hover:shadow-md text-sm font-medium"
              style={{ letterSpacing: "0.01em" }}
            />
            <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Phần bên phải: Icons + User Profile */}
        <div className="flex items-center space-x-3">
          {/* Mobile Search Icon */}
          <button className="md:hidden p-2.5 hover:bg-white/10 rounded-xl transition-all duration-200 backdrop-blur-sm border border-white/10 hover:border-white/20">
            <MagnifyingGlassIcon className="w-5 h-5" />
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2.5 hover:bg-white/10 rounded-xl transition-all duration-200 relative backdrop-blur-sm border border-white/10 hover:border-white/20"
            >
              <BellIcon className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-lg animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-3 w-80 bg-white text-gray-800 rounded-2xl shadow-2xl overflow-hidden z-50 border border-gray-200">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4">
                  <h3
                    className="text-white font-bold text-sm"
                    style={{ fontWeight: 700 }}
                  >
                    Thông báo
                  </h3>
                  <p className="text-blue-100 text-xs mt-0.5">
                    Bạn có {unreadCount} thông báo mới
                  </p>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`p-4 hover:bg-blue-50 transition-colors border-b border-gray-100 last:border-0 cursor-pointer ${
                        notif.unread ? "bg-blue-50/50" : ""
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div
                          className={`w-2 h-2 rounded-full mt-1.5 ${
                            notif.unread ? "bg-blue-600" : "bg-gray-300"
                          }`}
                        ></div>
                        <div className="flex-1">
                          <p
                            className="text-sm font-semibold text-gray-800"
                            style={{ fontWeight: 600 }}
                          >
                            {notif.message}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {notif.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 bg-gray-50 border-t border-gray-200">
                  <button className="w-full text-center text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                    Xem tất cả thông báo
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-2.5 p-1.5 pr-3 hover:bg-white/10 rounded-2xl transition-all duration-200 backdrop-blur-sm border border-white/10 hover:border-white/20 group"
            >
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6SGvshARHJ5GYSH_Kig8-cYNw5rO3nWn7mA&s"
                alt="User Avatar"
                className="w-9 h-9 rounded-xl border-2 border-white/30 shadow-md group-hover:border-white/50 transition-all"
              />
              <div className="hidden md:flex flex-col text-left">
                <span
                  className="text-sm font-bold text-white leading-tight"
                  style={{ fontWeight: 700 }}
                >
                  Admin User
                </span>
                <span className="text-xs text-blue-200 font-medium">
                  @admin123
                </span>
              </div>
              <ChevronDownIcon
                className={`hidden md:block w-4 h-4 text-blue-200 transition-transform duration-200 ${
                  showUserMenu ? "rotate-180" : ""
                }`}
              />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-3 w-56 bg-white text-gray-800 rounded-2xl shadow-2xl overflow-hidden z-50 border border-gray-200">
                <div className="p-4 bg-gradient-to-r from-blue-600 to-indigo-600 border-b border-white/10">
                  <div className="flex items-center space-x-3">
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6SGvshARHJ5GYSH_Kig8-cYNw5rO3nWn7mA&s"
                      alt="User Avatar"
                      className="w-12 h-12 rounded-xl border-2 border-white shadow-md"
                    />
                    <div>
                      <p
                        className="text-white font-bold text-sm"
                        style={{ fontWeight: 700 }}
                      >
                        Admin User
                      </p>
                      <p className="text-blue-100 text-xs">@admin123</p>
                    </div>
                  </div>
                </div>
                <div className="py-2">
                  <a
                    href="#"
                    className="flex items-center space-x-3 px-4 py-2.5 hover:bg-blue-50 transition-colors text-sm font-medium text-gray-700 hover:text-blue-600"
                  >
                    <UserCircleIcon className="w-5 h-5" />
                    <span>Hồ sơ của tôi</span>
                  </a>
                  <a
                    href="#"
                    className="flex items-center space-x-3 px-4 py-2.5 hover:bg-blue-50 transition-colors text-sm font-medium text-gray-700 hover:text-blue-600"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <span>Cài đặt</span>
                  </a>
                  <a
                    href="#"
                    className="flex items-center space-x-3 px-4 py-2.5 hover:bg-blue-50 transition-colors text-sm font-medium text-gray-700 hover:text-blue-600"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span>Trợ giúp</span>
                  </a>
                </div>
                <div className="border-t border-gray-200 p-2">
                  <button className="w-full flex items-center space-x-3 px-4 py-2.5 hover:bg-red-50 transition-colors text-sm font-semibold text-red-600 rounded-xl">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                      />
                    </svg>
                    <span>Đăng xuất</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
