import React, { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = () => {
    if (!email || !password) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      // Lưu thông tin đăng nhập
      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("userRole", "admin");
      localStorage.setItem("userEmail", email);
      window.dispatchEvent(new Event("roleChanged"));
      setIsLoading(false);
      
      // Chuyển sang dashboard
      window.location.href = "/dashboard/overview";
    }, 1200);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-gray-950 via-black to-gray-900 text-white">
      {/* Thêm font Montserrat cho Racing theme - hỗ trợ tiếng Việt tốt */}
      <link
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800;900&display=swap"
        rel="stylesheet"
      />

      {/* Background Racing Elements - Tăng độ sáng */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Pattern cờ đua - tăng opacity lên */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(45deg, #1a1a1a 25%, transparent 25%, transparent 75%, #1a1a1a 75%, #1a1a1a),
              linear-gradient(45deg, #1a1a1a 25%, transparent 25%, transparent 75%, #1a1a1a 75%, #1a1a1a)
            `,
            backgroundSize: '60px 60px',
            backgroundPosition: '0 0, 30px 30px',
          }}
        />
        {/* Đường kẻ racing - tăng độ sáng */}
        <div className="absolute inset-0">
          <div className="absolute top-[15%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-400/60 to-transparent animate-speed-line"></div>
          <div className="absolute top-[40%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent animate-speed-line delay-1000"></div>
          <div className="absolute top-[65%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-400/60 to-transparent animate-speed-line delay-2000"></div>
        </div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-20 bg-gradient-to-b from-transparent via-yellow-400/15 to-transparent blur-xl"></div>
      </div>

      {/* Main Content */}
      <div className="relative min-h-screen flex items-center justify-center p-6 z-10">
        <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8 bg-gray-900/70 backdrop-blur-xl rounded-3xl border border-yellow-500/30 shadow-2xl shadow-yellow-900/40 overflow-hidden">
          {/* Left - Title & Branding */}
          <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-950 p-10 md:p-16 flex flex-col items-center justify-center border-r border-yellow-500/20">
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-yellow-500/15 rounded-full blur-3xl animate-pulse-slow"></div>

            <div className="relative z-10 text-center space-y-4 mb-10">
              <div className="relative">
                <h1 className="text-5xl md:text-7xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 animate-gradient-x">
                  LOTUS KANDO
                </h1>
                <div className="absolute -top-2 -right-4 text-2xl font-bold text-red-500 animate-pulse">2026</div>
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-widest text-white uppercase drop-shadow-[0_0_15px_rgba(251,191,36,0.7)]">
                GRAND PRIX
              </h2>
              <div className="text-xl md:text-2xl font-medium text-yellow-400/90 tracking-wide mt-4">
                CUỘC ĐUA NHÀ HÀNG 
              </div>
            </div>

            <div className="w-64 h-2 bg-[repeating-linear-gradient(45deg,#fbbf24_0px,#fbbf24_10px,#000_10px,#000_20px)] rounded-full mb-8"></div>

            <p className="text-gray-300 text-center text-lg max-w-xs">
              Chiến thắng không chỉ là đích đến, mà là hành trình dẫn đầu!
            </p>
          </div>

          {/* Right - Login Form */}
          <div className="p-10 md:p-16 flex flex-col justify-center">
            <div className="max-w-md mx-auto w-full">
              {/* Tiêu đề ĐĂNG NHẬP - dùng Montserrat */}
              <h3 className="text-4xl md:text-5xl font-black text-yellow-400 mb-3 text-center tracking-wider uppercase drop-shadow-[0_0_10px_rgba(251,191,36,0.6)] font-['Montserrat']">
                ĐĂNG NHẬP
              </h3>
              <p className="text-gray-300 text-center mb-10">
                Quản trị cuộc đua Lotus Kando Grand Prix 2026
              </p>

              <div className="space-y-6">
                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2 uppercase tracking-wider">
                    Email
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-yellow-500/15 rounded-lg flex items-center justify-center">
                      <i className="fas fa-envelope text-yellow-400"></i>
                    </div>
                    <input
                      type="email"
                      placeholder="admin@lotuskando.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={isLoading}
                      className="w-full pl-16 pr-6 py-4 bg-gray-800/70 border-2 border-gray-700 rounded-xl text-white placeholder-gray-400 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/40 transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2 uppercase tracking-wider">
                    Mật khẩu
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-yellow-500/15 rounded-lg flex items-center justify-center">
                      <i className="fas fa-lock text-yellow-400"></i>
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSignIn()}
                      disabled={isLoading}
                      className="w-full pl-16 pr-14 py-4 bg-gray-800/70 border-2 border-gray-700 rounded-xl text-white placeholder-gray-400 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/40 transition-all duration-300"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-yellow-400 transition-colors"
                    >
                      <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'} text-xl`}></i>
                    </button>
                  </div>
                </div>

                {/* Nút BẮT ĐẦU ĐUA - dùng Montserrat */}
                <button
                  onClick={handleSignIn}
                  disabled={isLoading}
                  className="w-full py-5 bg-gradient-to-r from-yellow-500 via-yellow-400 to-amber-500 hover:from-yellow-600 hover:via-yellow-500 hover:to-amber-600 text-black font-black text-xl rounded-xl shadow-lg shadow-yellow-600/30 hover:shadow-yellow-500/50 transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 flex items-center justify-center gap-3 uppercase tracking-widest font-['Montserrat'] drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]"
                >
                  {isLoading ? (
                    <>
                      <div className="w-6 h-6 border-4 border-black/30 border-t-black rounded-full animate-spin"></div>
                      <span>KHỞI ĐỘNG...</span>
                    </>
                  ) : (
                    <>
                      <span>BẮT ĐẦU ĐUA</span>
                      <i className="fas fa-flag-checkered text-2xl"></i>
                    </>
                  )}
                </button>
              </div>

              <p className="text-center text-sm text-gray-500 mt-8">
                © 2026 Lotus Kando Grand Prix - Tec Teams
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Font Awesome */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
      />

      {/* Custom animations */}
      <style jsx>{`
        @keyframes speed-line {
          0%   { transform: translateX(-100%); opacity: 0; }
          50%  { opacity: 0.8; }
          100% { transform: translateX(100%); opacity: 0; }
        }

        @keyframes pulse-slow {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50%      { opacity: 0.35;  transform: scale(1.1); }
        }

        @keyframes gradient-x {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .animate-speed-line    { animation: speed-line 10s linear infinite; }
        .delay-1000            { animation-delay: 1.5s; }
        .delay-2000            { animation-delay: 3s; }
        .animate-pulse-slow    { animation: pulse-slow 8s ease-in-out infinite; }
        .animate-gradient-x    { background-size: 200% 200%; animation: gradient-x 12s ease infinite; }
      `}</style>
    </div>
  );
}