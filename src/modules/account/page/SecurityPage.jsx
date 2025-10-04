import React, { useState } from "react";
import {
  KeyIcon,
  ShieldCheckIcon,
  DevicePhoneMobileIcon,
  Cog6ToothIcon,
  EyeIcon,
  EyeSlashIcon,
  ArrowPathIcon,
  ClipboardDocumentIcon
} from "@heroicons/react/24/outline";

const SecurityPage = () => {
  const [activeSection, setActiveSection] = useState("change-password");
  const [passwordStrength, setPasswordStrength] = useState("weak");
  const [showSuccess, setShowSuccess] = useState(false);
  const [twoFAEnabled, setTwoFAEnabled] = useState(false);
  const [twoFAType, setTwoFAType] = useState("authenticator");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [backupCodes, setBackupCodes] = useState([]);
  const [securityLogs, setSecurityLogs] = useState([
    { date: "2025-10-01", action: "Đổi mật khẩu", user: "Admin User" },
    { date: "2025-09-30", action: "Bật 2FA", user: "Admin User" },
    { date: "2025-09-28", action: "Đăng nhập từ IP mới", user: "Admin User" }
  ]);
  const [riskLevel, setRiskLevel] = useState("🟢 An toàn");
  const [devices, setDevices] = useState([
    {
      id: 1,
      name: "Chrome - Windows",
      ip: "192.168.1.1",
      location: "TP.HCM, VN",
      lastLogin: "2025-10-02 10:30",
      current: true
    },
    {
      id: 2,
      name: "Safari - iPhone",
      ip: "10.0.0.1",
      location: "Hà Nội, VN",
      lastLogin: "2025-10-01 14:45"
    }
  ]);
  const [securityQuestions, setSecurityQuestions] = useState([
    { question: "Tên mẹ bạn là gì?", answer: "" },
    { question: "Tên trường tiểu học?", answer: "" }
  ]);
  const [blockIPs, setBlockIPs] = useState(["203.0.113.0/24"]);
  const [ssoEnabled, setSsoEnabled] = useState({
    google: false,
    microsoft: false
  });

  // 🔑 Password strength checker
  const handlePasswordChange = (password) => {
    setNewPassword(password);
    if (password.length < 8) setPasswordStrength("weak");
    else if (
      password.length < 12 ||
      !/[A-Z]/.test(password) ||
      !/[0-9]/.test(password)
    )
      setPasswordStrength("medium");
    else setPasswordStrength("strong");
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (newPassword === confirmPassword && newPassword.length >= 8) {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } else {
      alert("❌ Mật khẩu không khớp hoặc quá yếu!");
    }
  };

  // 🔒 2FA
  const toggleTwoFA = () => {
    if (!twoFAEnabled) {
      const codes = Array.from({ length: 10 }, () =>
        Math.random().toString(36).substr(2, 8).toUpperCase()
      );
      setBackupCodes(codes);
    }
    setTwoFAEnabled(!twoFAEnabled);
  };

  const copyBackupCodes = () => {
    navigator.clipboard.writeText(backupCodes.join("\n"));
    alert("✅ Đã copy mã dự phòng vào clipboard!");
  };

  const generateQR = () =>
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==";

  // 📱 Devices
  const logoutDevice = (id) => setDevices(devices.filter((d) => d.id !== id));
  const logoutAll = () => setDevices([]);

  const formatDate = (dateStr) => new Date(dateStr).toLocaleString("vi-VN");

  const getStrengthColor = () => {
    switch (passwordStrength) {
      case "strong":
        return "bg-green-100 text-green-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-red-100 text-red-800";
    }
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-900">🔐 Bảo mật</h1>

      {/* Risk Level */}
      <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-200 flex justify-between items-center">
        <span className="text-lg font-semibold">Mức độ rủi ro</span>
        <span
          className={`text-xl px-3 py-1 rounded-full ${
            riskLevel.includes("An toàn")
              ? "bg-green-100 text-green-800"
              : riskLevel.includes("Trung bình")
              ? "bg-yellow-100 text-yellow-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {riskLevel}
        </span>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <nav className="flex space-x-6 border-b p-4 text-sm font-medium">
          <button
            onClick={() => setActiveSection("change-password")}
            className={`flex items-center gap-1 ${
              activeSection === "change-password"
                ? "text-blue-600 border-b-2 border-blue-500"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <KeyIcon className="w-4 h-4" /> Đổi mật khẩu
          </button>
          <button
            onClick={() => setActiveSection("2fa")}
            className={`flex items-center gap-1 ${
              activeSection === "2fa"
                ? "text-blue-600 border-b-2 border-blue-500"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <ShieldCheckIcon className="w-4 h-4" /> 2FA
          </button>
          <button
            onClick={() => setActiveSection("devices")}
            className={`flex items-center gap-1 ${
              activeSection === "devices"
                ? "text-blue-600 border-b-2 border-blue-500"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <DevicePhoneMobileIcon className="w-4 h-4" /> Thiết bị
          </button>
          <button
            onClick={() => setActiveSection("advanced")}
            className={`flex items-center gap-1 ${
              activeSection === "advanced"
                ? "text-blue-600 border-b-2 border-blue-500"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <Cog6ToothIcon className="w-4 h-4" /> Nâng cao
          </button>
        </nav>

        {/* Change Password */}
        {activeSection === "change-password" && (
          <div className="p-6 max-w-md">
            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label>Mật khẩu hiện tại</label>
                <input
                  type={showPassword ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full mt-1 px-3 py-2 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label>Mật khẩu mới</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => handlePasswordChange(e.target.value)}
                    className="w-full mt-1 px-3 py-2 border rounded-lg"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    {showPassword ? (
                      <EyeSlashIcon className="w-5 h-5 text-gray-500" />
                    ) : (
                      <EyeIcon className="w-5 h-5 text-gray-500" />
                    )}
                  </button>
                </div>
                <span
                  className={`mt-1 inline-block px-2 py-1 text-xs font-semibold rounded-full ${getStrengthColor()}`}
                >
                  {passwordStrength.toUpperCase()}
                </span>
              </div>
              <div>
                <label>Xác nhận mật khẩu mới</label>
                <input
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full mt-1 px-3 py-2 border rounded-lg"
                  required
                />
              </div>
              <div className="flex justify-end gap-2">
                <button className="px-4 py-2 border rounded-lg">Hủy</button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg">
                  Thay đổi
                </button>
              </div>
              {showSuccess && (
                <div className="p-3 mt-2 bg-green-100 border text-green-700 rounded-lg">
                  ✅ Mật khẩu đã được thay đổi thành công!
                </div>
              )}
            </form>
          </div>
        )}

        {/* 2FA */}
        {activeSection === "2fa" && (
          <div className="p-6 space-y-6 max-w-md">
            <div className="flex justify-between">
              <span>Kích hoạt 2FA</span>
              <input
                type="checkbox"
                checked={twoFAEnabled}
                onChange={toggleTwoFA}
              />
            </div>
            {twoFAEnabled && (
              <>
                <select
                  value={twoFAType}
                  onChange={(e) => setTwoFAType(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                >
                  <option value="sms">SMS</option>
                  <option value="email">Email</option>
                  <option value="authenticator">Google Authenticator</option>
                </select>

                {twoFAType === "authenticator" && (
                  <div className="text-center">
                    <p className="mb-2">Quét mã QR:</p>
                    <img
                      src={generateQR()}
                      alt="QR"
                      className="mx-auto w-32 h-32"
                    />
                  </div>
                )}

                <div>
                  <h4 className="font-medium mb-2">Mã dự phòng</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm font-mono">
                    {backupCodes.map((c, i) => (
                      <div
                        key={i}
                        className="bg-gray-100 p-2 rounded text-center"
                      >
                        {c}
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={copyBackupCodes}
                    className="mt-2 flex items-center text-blue-600 text-sm"
                  >
                    <ClipboardDocumentIcon className="w-4 h-4 mr-1" />
                    Copy tất cả
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* Devices */}
        {activeSection === "devices" && (
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">Thiết bị đăng nhập</h3>
              <button
                onClick={logoutAll}
                className="bg-red-600 text-white px-3 py-1 rounded-lg"
              >
                Đăng xuất tất cả
              </button>
            </div>
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2 text-left">Thiết bị</th>
                  <th className="p-2">IP / Vị trí</th>
                  <th className="p-2">Thời gian</th>
                  <th className="p-2">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {devices.map((d) => (
                  <tr
                    key={d.id}
                    className={`border-b ${
                      d.current ? "bg-green-50" : "bg-white"
                    }`}
                  >
                    <td className="p-2">{d.name}</td>
                    <td className="p-2">
                      {d.ip} - {d.location}
                    </td>
                    <td className="p-2">{formatDate(d.lastLogin)}</td>
                    <td className="p-2">
                      {!d.current && (
                        <button
                          onClick={() => logoutDevice(d.id)}
                          className="text-red-600"
                        >
                          Đăng xuất
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Advanced */}
        {activeSection === "advanced" && (
          <div className="p-6 space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Câu hỏi bảo mật</h3>
              {securityQuestions.map((q, i) => (
                <div key={i} className="mb-3">
                  <label className="text-sm">{q.question}</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border rounded-lg mt-1"
                  />
                </div>
              ))}
            </div>
            <div>
              <h3 className="font-semibold mb-2">Chặn IP</h3>
              <textarea
                value={blockIPs.join("\n")}
                onChange={(e) => setBlockIPs(e.target.value.split("\n"))}
                className="w-full border rounded-lg p-2"
              />
            </div>
            <div>
              <h3 className="font-semibold mb-2">Tích hợp SSO</h3>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={ssoEnabled.google}
                  onChange={(e) =>
                    setSsoEnabled({ ...ssoEnabled, google: e.target.checked })
                  }
                />
                Google
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={ssoEnabled.microsoft}
                  onChange={(e) =>
                    setSsoEnabled({
                      ...ssoEnabled,
                      microsoft: e.target.checked
                    })
                  }
                />
                Microsoft
              </label>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Lịch sử bảo mật</h3>
              <ul className="text-sm">
                {securityLogs.map((log, i) => (
                  <li key={i}>
                    {formatDate(log.date)} - {log.action}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SecurityPage;
