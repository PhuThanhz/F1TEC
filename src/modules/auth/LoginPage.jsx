import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("admin");

  const handleLogin = () => {
    if (!email || !password) {
      alert("Vui lòng nhập email và mật khẩu!");
      return;
    }

    // Lưu trạng thái vào localStorage
    localStorage.setItem("isAuthenticated", "true");
    localStorage.setItem("userRole", role);
    localStorage.setItem("userEmail", email);

    // Báo cho toàn bộ ứng dụng biết đã đổi role
    window.dispatchEvent(new Event("roleChanged"));

    // Xác định dashboard tương ứng với role
    let redirectPath = "/";
    switch (role) {
      case "admin":
        redirectPath = "/dashboard/overview";
        break;
      case "supplier":
        redirectPath = "/dashboard-supplier";
        break;
      case "distributor":
        redirectPath = "/dashboard-distributor";
        break;
      case "staff":
        redirectPath = "/dashboard-staff";
        break;
      default:
        redirectPath = "/dashboard/overview";
    }

    // Chuyển hướng sang dashboard phù hợp
    navigate(redirectPath, { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-rose-50 via-pink-50 to-orange-50 px-4 relative overflow-hidden">
      {/* Hoa anh đào bay nhẹ */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 left-10 text-pink-300 text-8xl animate-float">
          🌸
        </div>
        <div className="absolute bottom-20 right-20 text-pink-300 text-6xl animate-float-delay-1">
          🌸
        </div>
        <div className="absolute top-1/3 right-1/4 text-rose-300 text-7xl animate-float-delay-2">
          🌸
        </div>
        <div className="absolute bottom-1/3 left-1/4 text-pink-200 text-5xl animate-float">
          🌸
        </div>
      </div>

      {/* Họa tiết cánh hoa rơi nhỏ */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/3 text-rose-200 text-3xl animate-float-delay-1">
          🌺
        </div>
        <div className="absolute top-2/3 right-1/3 text-pink-200 text-2xl animate-float-delay-2">
          🌺
        </div>
        <div className="absolute bottom-1/4 left-1/2 text-pink-300 text-3xl animate-float">
          🌺
        </div>
      </div>

      {/* Lá maple Nhật Bản */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute top-40 right-32 text-orange-300 text-5xl animate-float-slow">
          🍁
        </div>
        <div className="absolute bottom-40 left-32 text-red-300 text-4xl animate-float-slow-delay">
          🍁
        </div>
      </div>

      {/* Vòng tròn mờ trang trí */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-pink-200 rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-rose-200 rounded-full opacity-10 blur-3xl"></div>

      <div className="w-full max-w-sm bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl border border-rose-100 overflow-hidden relative z-10">
        {/* Header thanh lịch */}
        <div className="bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 px-8 py-8 text-center border-b border-rose-100 relative">
          {/* Họa tiết sóng Nhật ở góc */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <path
                d="M0,50 Q25,30 50,50 T100,50"
                stroke="#ec4899"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M0,60 Q25,40 50,60 T100,60"
                stroke="#f43f5e"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M0,70 Q25,50 50,70 T100,70"
                stroke="#fb923c"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </div>

          <div className="w-20 h-20 mx-auto mb-4 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-rose-300 to-orange-300 rounded-full opacity-20 animate-pulse"></div>
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl border-2 border-rose-100 relative z-10">
              <span className="text-4xl">🌸</span>
            </div>
          </div>

          <h1 className="text-2xl font-light text-gray-800 tracking-widest mb-1 relative z-10">
            Lotus Panel
          </h1>
          <p className="text-sm text-gray-500 font-light relative z-10">
            Chào mừng trở lại
          </p>
        </div>

        {/* Form tối giản sang trọng */}
        <div className="p-8 space-y-5">
          {/* Divider với hoa nhỏ */}
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-rose-200"></div>
            <span className="text-rose-300 text-sm">✿</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-rose-200"></div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-500 mb-2 tracking-wider">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-rose-50/30 border border-rose-100 rounded-xl focus:border-rose-300 focus:bg-white transition-all outline-none text-sm placeholder-gray-400"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-500 mb-2 tracking-wider">
              Mật khẩu
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-rose-50/30 border border-rose-100 rounded-xl focus:border-rose-300 focus:bg-white transition-all outline-none text-sm placeholder-gray-400"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-500 mb-2 tracking-wider">
              Vai trò
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-3 bg-rose-50/30 border border-rose-100 rounded-xl focus:border-rose-300 focus:bg-white transition-all outline-none text-sm"
            >
              <option value="admin">Admin</option>
              <option value="supplier">Supplier</option>
              <option value="distributor">Distributor</option>
              <option value="staff">Staff</option>
            </select>
          </div>

          <button
            onClick={handleLogin}
            className="w-full mt-6 py-3 bg-gradient-to-r from-rose-400 via-pink-400 to-orange-400 text-white font-medium rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 text-sm tracking-wide relative overflow-hidden group"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Đăng nhập
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-rose-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>

          <div className="text-center pt-2">
            <a
              href="#"
              className="text-sm text-gray-400 hover:text-rose-400 font-light transition-colors inline-flex items-center gap-2"
            >
              <span className="text-rose-300">✿</span>
              Quên mật khẩu?
            </a>
          </div>
        </div>

        {/* Viền gradient đơn giản */}
        <div className="h-1.5 bg-gradient-to-r from-rose-300 via-pink-300 to-orange-300"></div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-30px) rotate(10deg);
            opacity: 0.4;
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delay-1 {
          animation: float 7s ease-in-out infinite;
          animation-delay: 1.5s;
        }
        .animate-float-delay-2 {
          animation: float 8s ease-in-out infinite;
          animation-delay: 3s;
        }
        @keyframes float-slow {
          0%,
          100% {
            transform: translateY(0) rotate(-5deg);
            opacity: 0.15;
          }
          50% {
            transform: translateY(-40px) rotate(15deg);
            opacity: 0.2;
          }
        }
        .animate-float-slow {
          animation: float-slow 10s ease-in-out infinite;
        }
        .animate-float-slow-delay {
          animation: float-slow 12s ease-in-out infinite;
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
}
