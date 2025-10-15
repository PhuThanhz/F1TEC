// ✅ src/components/Header.jsx
import {
  UserCircleIcon,
  BellIcon,
  MagnifyingGlassIcon,
  Bars3Icon,
  ChevronDownIcon
} from "@heroicons/react/24/outline";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Logo = () => (
  <div className="flex items-center space-x-3 group cursor-pointer">
    <div className="relative">
      <div className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/40 group-hover:shadow-blue-500/60 transition-all duration-300 group-hover:scale-105 border-2 border-blue-200">
        <span className="text-3xl">🌊</span>
      </div>
      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
    </div>
    <div className="hidden md:block">
      <span className="text-xl font-light text-white tracking-wider drop-shadow-lg">
        Lotus Panel
      </span>
      <p className="text-xs text-blue-50 font-light">Hệ thống quản lý</p>
    </div>
  </div>
);

const Header = ({ toggleSidebar }) => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      message: "Đơn hàng mới nhận được",
      time: "10 phút trước",
      unread: true
    },
    {
      id: 2,
      message: "Cập nhật hệ thống có sẵn",
      time: "1 giờ trước",
      unread: true
    },
    {
      id: 3,
      message: "Hồ sơ đã được cập nhật",
      time: "2 giờ trước",
      unread: false
    }
  ]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();
  const unreadCount = notifications.filter((n) => n.unread).length;

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userRole");
    window.dispatchEvent(new Event("roleChanged"));
    navigate("/login", { replace: true });
  };

  return (
    <header className="bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 text-white shadow-xl fixed top-0 w-full z-30 border-b-2 border-white/20">
      {/* Họa tiết sóng Nhật ở background */}
      <div className="absolute inset-0 opacity-10 overflow-hidden">
        <svg
          className="absolute top-0 left-0 w-full h-full"
          viewBox="0 0 1200 60"
        >
          <path
            d="M0,30 Q150,10 300,30 T600,30 T900,30 T1200,30"
            stroke="white"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M0,40 Q150,20 300,40 T600,40 T900,40 T1200,40"
            stroke="white"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      </div>

      <div className="container mx-auto py-3.5 px-4 md:px-6 flex justify-between items-center relative z-10">
        {/* Toggle sidebar + Logo */}
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleSidebar}
            className="p-2.5 hover:bg-white/20 rounded-xl transition-all md:hidden backdrop-blur-sm"
          >
            <Bars3Icon className="w-5 h-5" />
          </button>
          <Logo />
        </div>

        {/* Thanh tìm kiếm */}
        <div className="hidden md:flex flex-1 max-w-xl mx-6">
          <div className="relative w-full group">
            <input
              type="text"
              placeholder="Tìm kiếm nhanh..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-2.5 pl-11 pr-4 rounded-2xl bg-white/95 backdrop-blur-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-300 border border-blue-100"
            />
            <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-400 text-lg"></span>
          </div>
        </div>

        {/* Phần phải */}
        <div className="flex items-center space-x-3">
          {/* Thông báo */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2.5 hover:bg-white/20 rounded-xl transition-all relative backdrop-blur-sm"
            >
              <BellIcon className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-br from-red-500 to-orange-500 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-lg">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Dropdown thông báo */}
            {showNotifications && (
              <div className="absolute right-0 mt-3 w-80 bg-white/95 backdrop-blur-lg text-gray-800 rounded-2xl shadow-2xl border border-blue-100 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 px-4 py-3 border-b border-blue-100">
                  <h3 className="font-medium text-gray-800 flex items-center gap-2">
                    <span className="text-blue-500">🔔</span>
                    Thông báo
                  </h3>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`px-4 py-3 hover:bg-blue-50/50 transition-colors border-b border-gray-100 last:border-0 ${
                        notif.unread ? "bg-blue-50/30" : ""
                      }`}
                    >
                      <p className="text-sm text-gray-700 font-medium">
                        {notif.message}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Menu user */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-2.5 p-1.5 pr-3 hover:bg-white/20 rounded-2xl backdrop-blur-sm transition-all"
            >
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6SGvshARHJ5GYSH_Kig8-cYNw5rO3nWn7mA&s"
                alt="User Avatar"
                className="w-9 h-9 rounded-xl border-2 border-white/50 shadow-lg"
              />
              <ChevronDownIcon
                className={`hidden md:block w-4 h-4 text-white transition-transform ${
                  showUserMenu ? "rotate-180" : ""
                }`}
              />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-3 w-56 bg-white/95 backdrop-blur-lg text-gray-800 rounded-2xl shadow-2xl border border-blue-100 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 px-4 py-3 border-b border-blue-100">
                  <p className="text-sm font-medium text-gray-700">
                    Admin User
                  </p>
                  <p className="text-xs text-gray-500">admin@lotus.com</p>
                </div>

                <div className="py-2">
                  <a
                    href="#"
                    className="flex items-center space-x-3 px-4 py-2.5 hover:bg-blue-50 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
                  >
                    <UserCircleIcon className="w-5 h-5" />
                    <span>Hồ sơ của tôi</span>
                  </a>
                </div>

                <div className="border-t border-blue-100 p-2">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-3 px-4 py-2.5 hover:bg-red-50 text-sm font-semibold text-red-500 rounded-xl transition-colors group"
                  >
                    <svg
                      className="w-5 h-5 group-hover:scale-110 transition-transform"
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
