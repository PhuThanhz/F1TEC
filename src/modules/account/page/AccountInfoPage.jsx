import React, { useState, useEffect } from "react";
import { ClockIcon } from "@heroicons/react/24/outline";

import {
  ArrowLeftIcon,
  UserIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  BuildingOfficeIcon,
  BanknotesIcon,
  LockClosedIcon,
  KeyIcon,
  DevicePhoneMobileIcon,
  QrCodeIcon,
  ShieldCheckIcon
} from "@heroicons/react/24/outline";

const AccountInfoPage = () => {
  const [activeTab, setActiveTab] = useState("info");
  const [userRole, setUserRole] = useState("Admin"); // Simulate role
  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@example.com",
    phone: "0123456789",
    address: "123 Đường ABC, Quận 1, TP.HCM",
    avatar: "https://via.placeholder.com/150?text=Avatar",
    company: "Lotus Japan Mall",
    bankAccount: "123456789 - Vietcombank",
    lastLogin: "2025-10-01 14:30",
    recentActions: [
      { action: "Đăng nhập", time: "2025-10-01 14:30" },
      { action: "Cập nhật sản phẩm", time: "2025-09-30 10:15" }
    ],
    loginDevices: [
      {
        device: "Chrome - Windows",
        ip: "192.168.1.1",
        location: "TP.HCM, VN",
        lastLogin: "2025-10-01 14:30"
      },
      {
        device: "Safari - iPhone",
        ip: "10.0.0.1",
        location: "Hà Nội, VN",
        lastLogin: "2025-09-28 09:45"
      }
    ],
    twoFAEnabled: false,
    securityQuestions: ["Mẹ kiêng tên gì?", "Tên trường tiểu học?"],
    securityStatus: "🟢 An toàn" // 🟢 An toàn, 🟡 Trung bình, 🔴 Nguy hiểm
  });
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ ...profile });
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    setFormData({
      name: profile.name,
      email: profile.email,
      phone: profile.phone,
      address: profile.address,
      company: profile.company,
      bankAccount: profile.bankAccount
    });
  }, [profile]);

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setProfile({ ...profile, ...formData });
    setEditMode(false);
    console.log("Updated profile:", formData);
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (newPassword === confirmPassword) {
      console.log("Password changed");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }
  };

  const toggleTwoFA = () => {
    setProfile({ ...profile, twoFAEnabled: !profile.twoFAEnabled });
    console.log("2FA toggled:", !profile.twoFAEnabled);
  };

  const logoutDevice = (ip) => {
    console.log("Logout device:", ip);
    // Simulate removal
    setProfile({
      ...profile,
      loginDevices: profile.loginDevices.filter((d) => d.ip !== ip)
    });
  };

  const formatDate = (dateStr) => new Date(dateStr).toLocaleString("vi-VN");

  const InputField = ({
    label,
    name,
    value,
    onChange,
    placeholder,
    type = "text",
    disabled = false,
    icon: Icon,
    required = false
  }) => (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700 flex items-center space-x-2">
        {Icon && <Icon className="w-4 h-4 text-gray-400" />}
        <span>
          {label} {required && <span className="text-red-500">*</span>}
        </span>
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm ${
          disabled ? "bg-gray-50 text-gray-500" : "bg-white"
        }`}
      />
    </div>
  );

  const TextAreaField = ({
    label,
    name,
    value,
    onChange,
    placeholder,
    disabled = false,
    rows = 3
  }) => (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        rows={rows}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm resize-none ${
          disabled ? "bg-gray-50 text-gray-500" : "bg-white"
        }`}
      />
    </div>
  );

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div className="flex items-center gap-4">
        <button className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors">
          <ArrowLeftIcon className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-semibold text-gray-900">
          Quản lý tài khoản
        </h1>
      </div>

      {/* Security Status Badge */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <ShieldCheckIcon className="w-6 h-6 text-green-500" />
            <span className="text-lg font-semibold text-gray-900">
              Trạng thái bảo mật
            </span>
          </div>
          <span className="text-xl font-medium">{profile.securityStatus}</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab("info")}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === "info"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Thông tin tài khoản
            </button>
            <button
              onClick={() => setActiveTab("security")}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === "security"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Bảo mật
            </button>
          </nav>
        </div>

        {/* Tab: Thông tin tài khoản */}
        {activeTab === "info" && (
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Panel: Profile Card */}
              <div className="lg:col-span-1 space-y-6">
                <div className="text-center space-y-4">
                  <img
                    src={profile.avatar}
                    alt="Avatar"
                    className="w-32 h-32 mx-auto rounded-full object-cover border-4 border-white shadow-lg"
                  />
                  <div>
                    <button
                      onClick={() => setEditMode(!editMode)}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm font-medium transition-colors"
                    >
                      {editMode ? "Hủy chỉnh sửa" : "Chỉnh sửa ảnh"}
                    </button>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-6 space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 text-center">
                    {profile.name}
                  </h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center justify-center space-x-2">
                      <EnvelopeIcon className="w-4 h-4" />
                      <span>{profile.email}</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <PhoneIcon className="w-4 h-4" />
                      <span>{profile.phone}</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <MapPinIcon className="w-4 h-4" />
                      <span>{profile.address}</span>
                    </div>
                  </div>
                  <span
                    className={`inline-block w-full text-center px-3 py-1 text-xs font-semibold rounded-full ${
                      userRole === "Admin"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-green-100 text-green-800"
                    }`}
                  >
                    {userRole}
                  </span>
                </div>
                {userRole !== "Admin" && (
                  <div className="bg-gray-50 rounded-xl p-6 space-y-3">
                    <h4 className="font-medium text-gray-900 flex items-center space-x-2">
                      <BuildingOfficeIcon className="w-5 h-5" />
                      <span>Thông tin công ty</span>
                    </h4>
                    <p className="text-sm text-gray-600">{profile.company}</p>
                    <p className="text-sm text-gray-600 flex items-center space-x-2">
                      <BanknotesIcon className="w-4 h-4" />
                      <span>{profile.bankAccount}</span>
                    </p>
                  </div>
                )}
                {/* Recent Activity */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h4 className="font-medium text-gray-900 mb-3 flex items-center space-x-2">
                    <ClockIcon className="w-5 h-5" />
                    <span>Lịch sử hoạt động gần đây</span>
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    {profile.recentActions.map((action, i) => (
                      <li key={i} className="flex justify-between">
                        <span>{action.action}</span>
                        <span className="text-gray-500">
                          {formatDate(action.time)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Panel: Edit Form */}
              <div className="lg:col-span-2">
                <form onSubmit={handleUpdateProfile} className="space-y-6">
                  <InputField
                    label="Họ tên"
                    name="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Nhập họ tên"
                    icon={UserIcon}
                    required
                    disabled={!editMode}
                  />
                  <InputField
                    label="Email"
                    name="email"
                    value={formData.email}
                    onChange={() => {}} // Not editable
                    placeholder="Nhập email"
                    icon={EnvelopeIcon}
                    disabled
                  />
                  <InputField
                    label="Số điện thoại"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="Nhập số điện thoại"
                    type="tel"
                    icon={PhoneIcon}
                    disabled={!editMode}
                  />
                  <TextAreaField
                    label="Địa chỉ"
                    name="address"
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                    placeholder="Nhập địa chỉ"
                    disabled={!editMode}
                  />
                  {userRole !== "Admin" && (
                    <>
                      <InputField
                        label="Tên công ty/Brand"
                        name="company"
                        value={formData.company}
                        onChange={(e) =>
                          setFormData({ ...formData, company: e.target.value })
                        }
                        placeholder="Nhập tên công ty"
                        icon={BuildingOfficeIcon}
                        disabled={!editMode}
                      />
                      <InputField
                        label="Tài khoản ngân hàng"
                        name="bankAccount"
                        value={formData.bankAccount}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            bankAccount: e.target.value
                          })
                        }
                        placeholder="Nhập tài khoản ngân hàng"
                        icon={BanknotesIcon}
                        disabled={!editMode}
                      />
                    </>
                  )}
                  {editMode ? (
                    <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
                      <button
                        type="button"
                        onClick={() => {
                          setEditMode(false);
                          setFormData({
                            name: profile.name,
                            email: profile.email,
                            phone: profile.phone,
                            address: profile.address,
                            company: profile.company,
                            bankAccount: profile.bankAccount
                          });
                        }}
                        className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                      >
                        Hủy
                      </button>
                      <button
                        type="submit"
                        className="flex items-center gap-2 px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                      >
                        Cập nhật thông tin
                      </button>
                    </div>
                  ) : (
                    <div className="pt-6 border-t border-gray-200">
                      <button
                        type="button"
                        onClick={() => setEditMode(true)}
                        className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 text-sm font-medium transition-colors"
                      >
                        Chỉnh sửa
                      </button>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Tab: Bảo mật */}
        {activeTab === "security" && (
          <div className="p-6 space-y-6">
            {/* Sub-tabs for Security */}
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex space-x-8">
                <button
                  onClick={() => setActiveTab("change-password")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === "change-password"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Đổi mật khẩu
                </button>
                <button
                  onClick={() => setActiveTab("2fa")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === "2fa"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Xác thực 2 lớp
                </button>
                <button
                  onClick={() => setActiveTab("devices")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === "devices"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Thiết bị đăng nhập
                </button>
              </nav>
            </div>

            {/* Change Password */}
            {activeTab === "change-password" && (
              <div className="max-w-md space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                  <LockClosedIcon className="w-5 h-5" />
                  <span>Đổi mật khẩu</span>
                </h3>
                <form onSubmit={handleChangePassword} className="space-y-4">
                  <InputField
                    label="Mật khẩu hiện tại"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    type="password"
                    icon={KeyIcon}
                    required
                  />
                  <InputField
                    label="Mật khẩu mới"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    type="password"
                    icon={KeyIcon}
                    required
                  />
                  <InputField
                    label="Xác nhận mật khẩu mới"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    type="password"
                    icon={KeyIcon}
                    required
                  />
                  <div className="flex justify-end pt-4 border-t border-gray-200">
                    <button
                      type="submit"
                      className="bg-green-600 text-white px-6 py-2.5 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                    >
                      Đổi mật khẩu
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* 2FA */}
            {activeTab === "2fa" && (
              <div className="max-w-md space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                  <ShieldCheckIcon className="w-5 h-5" />
                  <span>Xác thực 2 lớp</span>
                </h3>
                <div className="bg-gray-50 rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">
                      Bật xác thực 2 lớp
                    </span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={profile.twoFAEnabled}
                        onChange={toggleTwoFA}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  {profile.twoFAEnabled && (
                    <div className="space-y-4">
                      <p className="text-sm text-gray-600">
                        Quét mã QR sau bằng Google Authenticator:
                      </p>
                      <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
                        <QrCodeIcon className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                        <p className="text-sm text-gray-600 mb-2">
                          Hoặc nhập mã thủ công:
                        </p>
                        <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono">
                          JBSWY3DPEHPK3PXP
                        </code>
                      </div>
                    </div>
                  )}
                  <div className="space-y-2 pt-4 border-t border-gray-200">
                    <h4 className="font-medium text-gray-900">
                      Câu hỏi bảo mật
                    </h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      {profile.securityQuestions.map((q, i) => (
                        <li key={i} className="flex space-x-2">
                          <span className="font-medium">{i + 1}.</span>
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Login Devices */}
            {activeTab === "devices" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                  <DevicePhoneMobileIcon className="w-5 h-5" />
                  <span>Thiết bị đã đăng nhập</span>
                </h3>
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Thiết bị
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          IP / Vị trí
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Thời gian đăng nhập
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Hành động
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {profile.loginDevices.map((device, i) => (
                        <tr key={i} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {device.device}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {device.ip} - {device.location}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {formatDate(device.lastLogin)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <button
                              onClick={() => logoutDevice(device.ip)}
                              className="text-red-600 hover:text-red-900 text-sm font-medium transition-colors"
                            >
                              Đăng xuất
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AccountInfoPage;
