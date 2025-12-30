import {
  UserCircleIcon,
  MagnifyingGlassIcon,
  Bars3Icon,
  ChevronDownIcon,
  BellIcon,
  TrophyIcon
} from "@heroicons/react/24/outline";
import { useState } from "react";

const Logo = () => (
  <div className="flex items-center space-x-3 group cursor-pointer">
    <div className="relative">
      {/* Racing stripes effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-red-500 to-red-600 rounded-xl blur-sm opacity-70 group-hover:opacity-100 transition-all duration-300 animate-pulse"></div>
      <div className="relative bg-white rounded-xl p-2 shadow-xl">
        <img 
          src="/LOGOFINAL.png" 
          alt="Lotus Logo"
          className="h-9 w-9 object-contain"
        />
      </div>
      {/* Racing flag corner */}
      <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full border-2 border-white shadow-lg"></div>
    </div>
    
    <div className="hidden md:flex md:flex-col md:justify-center">
      <div className="flex items-center space-x-2">
        <span className="text-lg font-black text-white tracking-wide drop-shadow-lg leading-tight">
          LOTUS KANDO
        </span>
        <span className="text-xs font-bold text-yellow-300 bg-red-600 px-2 py-0.5 rounded-md shadow-lg animate-pulse">
          GP
        </span>
      </div>
      <p 
        className="text-[10px] text-yellow-200 font-bold tracking-[0.25em] leading-tight mt-0.5 uppercase drop-shadow-lg" 
        style={{ 
          fontFamily: "'Rajdhani', 'Orbitron', 'Montserrat', sans-serif",
          textShadow: '0 2px 8px rgba(0,0,0,0.5)'
        }}
      >
        GRAND PRIX 2026
      </p>
    </div>
  </div>
);

const Header = ({ toggleSidebar }) => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Mock data
  const currentRank = 12;

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userRole");
    window.location.href = "/login";
  };

  const notifications = [
    { id: 1, text: "🏆 Bạn vừa vượt qua Store HN-05!", time: "5 phút trước", type: "success" },
    { id: 2, text: "⚠️ Food Cost tháng này đã vượt 32%", time: "1 giờ trước", type: "warning" },
    { id: 3, text: "⭐ Nhận được review 5 sao mới!", time: "2 giờ trước", type: "info" }
  ];

  return (
    <header className="bg-gradient-to-r from-gray-900 via-red-900 to-gray-900 text-white shadow-2xl fixed top-0 w-full z-30 border-b-4 border-yellow-500">
      {/* Racing track pattern background */}
      <div className="absolute inset-0 opacity-10 overflow-hidden">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 10px,
            rgba(255,255,255,0.1) 10px,
            rgba(255,255,255,0.1) 20px
          )`
        }}></div>
      </div>

      {/* Top accent strip - racing stripe */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-red-500 to-yellow-400"></div>

      <div className="container mx-auto py-3 px-4 md:px-6 flex justify-between items-center relative z-10">
        {/* Left: Toggle + Logo */}
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleSidebar}
            className="p-2.5 hover:bg-white/10 rounded-lg transition-all md:hidden backdrop-blur-sm border border-white/20"
          >
            <Bars3Icon className="w-5 h-5" />
          </button>
          
          <Logo />
        </div>

        {/* Center: Search bar - Racing theme */}
        <div className="hidden md:flex flex-1 max-w-xl mx-6">
          <div className="relative w-full group">
            <input
              type="text"
              placeholder="🏁 Tìm kiếm đối thủ, xem bảng xếp hạng..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-2.5 pl-11 pr-4 rounded-xl bg-black/40 backdrop-blur-md text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 border border-yellow-500/30 transition-all"
            />
            <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-yellow-400" />
          </div>
        </div>

        {/* Right: Notifications + User Menu */}
        <div className="flex items-center space-x-3">
          {/* Leaderboard quick access */}
          <button className="hidden lg:flex items-center space-x-2 px-3 py-2 bg-yellow-500/20 hover:bg-yellow-500/30 rounded-lg backdrop-blur-sm transition-all border border-yellow-500/40 group">
            <TrophyIcon className="w-5 h-5 text-yellow-400 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-bold text-yellow-300">Bảng xếp hạng</span>
          </button>

          {/* Notifications bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2.5 hover:bg-white/10 rounded-lg backdrop-blur-sm transition-all border border-white/20 relative"
            >
              <BellIcon className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-gray-900 animate-pulse"></span>
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-3 w-80 bg-gray-900/95 backdrop-blur-xl text-white rounded-xl shadow-2xl border border-yellow-500/30 overflow-hidden">
                <div className="bg-gradient-to-r from-yellow-500/20 to-red-500/20 px-4 py-3 border-b border-yellow-500/30">
                  <p className="text-sm font-bold text-yellow-300">🔔 Thông báo đua</p>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className="px-4 py-3 hover:bg-white/5 border-b border-gray-800 cursor-pointer transition-colors"
                    >
                      <p className="text-sm text-white">{notif.text}</p>
                      <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-2.5 p-1.5 pr-3 hover:bg-white/10 rounded-xl backdrop-blur-sm transition-all border border-white/20"
            >
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6SGvshARHJ5GYSH_Kig8-cYNw5rO3nWn7mA&s"
                alt="User Avatar"
                className="w-9 h-9 rounded-lg border-2 border-yellow-500/50 shadow-lg"
              />
              <ChevronDownIcon
                className={`hidden md:block w-4 h-4 text-yellow-300 transition-transform ${
                  showUserMenu ? "rotate-180" : ""
                }`}
              />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-3 w-64 bg-gray-900/95 backdrop-blur-xl text-white rounded-xl shadow-2xl border border-yellow-500/30 overflow-hidden">
                <div className="bg-gradient-to-r from-yellow-500/20 to-red-500/20 px-4 py-3 border-b border-yellow-500/30">
                  <p className="text-sm font-bold text-white">Store Manager</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <div className="flex-1 bg-gray-800 rounded-full h-2 overflow-hidden">
                      <div className="bg-gradient-to-r from-yellow-400 to-red-500 h-full" style={{ width: '65%' }}></div>
                    </div>
                    <span className="text-xs font-bold text-yellow-300">Rank #{currentRank}</span>
                  </div>
                </div>

                <div className="py-2">
                  <a
                    href="#"
                    className="flex items-center space-x-3 px-4 py-2.5 hover:bg-white/5 text-sm font-medium transition-colors"
                  >
                    <UserCircleIcon className="w-5 h-5 text-yellow-400" />
                    <span>Hồ sơ tay đua</span>
                  </a>
                  <a
                    href="#"
                    className="flex items-center space-x-3 px-4 py-2.5 hover:bg-white/5 text-sm font-medium transition-colors"
                  >
                    <TrophyIcon className="w-5 h-5 text-yellow-400" />
                    <span>Thành tích của tôi</span>
                  </a>
                </div>

                <div className="border-t border-gray-800 p-2">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-3 px-4 py-2.5 hover:bg-red-500/20 text-sm font-bold text-red-400 rounded-lg transition-colors group"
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
                    <span>Rời đường đua</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom racing accent strip */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>
    </header>
  );
};

export default Header;