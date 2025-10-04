import React, { useState } from "react";
import {
  PlusIcon,
  MagnifyingGlassIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  PencilIcon,
  TrashIcon,
  XMarkIcon
} from "@heroicons/react/24/outline";

const KetNoiKenhBan = () => {
  const [channels, setChannels] = useState([
    {
      id: 1,
      name: "Shopee",
      status: "Chưa kết nối",
      connectedDate: null,
      apiKey: "",
      apiSecret: ""
    },
    {
      id: 2,
      name: "Lazada",
      status: "Đã kết nối",
      connectedDate: "2025-09-15",
      apiKey: "shopee_key_123",
      apiSecret: "shopee_secret_456"
    },
    {
      id: 3,
      name: "Facebook Shop",
      status: "Lỗi kết nối",
      connectedDate: "2025-10-01",
      apiKey: "fb_key_789",
      apiSecret: ""
    },
    {
      id: 4,
      name: "Tiki",
      status: "Chưa kết nối",
      connectedDate: null,
      apiKey: "",
      apiSecret: ""
    }
  ]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [channelToDisconnect, setChannelToDisconnect] = useState(null);
  const [currentChannel, setCurrentChannel] = useState(null);
  const [formData, setFormData] = useState({ apiKey: "", apiSecret: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const filteredChannels = channels.filter((ch) =>
    ch.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openConnectModal = (channel) => {
    setCurrentChannel(channel);
    setFormData({
      apiKey: channel.apiKey || "",
      apiSecret: channel.apiSecret || ""
    });
    setError("");
    setIsModalOpen(true);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleConnect = async () => {
    if (!formData.apiKey || !formData.apiSecret) {
      setError("Vui lòng nhập đầy đủ API Key và Secret!");
      return;
    }

    setLoading(true);
    setError("");

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000)); // Mock delay
      setChannels(
        channels.map((ch) =>
          ch.id === currentChannel.id
            ? {
                ...ch,
                status: "Đã kết nối",
                connectedDate: new Date().toISOString().split("T")[0],
                apiKey: formData.apiKey,
                apiSecret: formData.apiSecret
              }
            : ch
        )
      );
      setIsModalOpen(false);
      alert("Kết nối thành công!");
    } catch (err) {
      setError("Lỗi kết nối: Vui lòng kiểm tra thông tin!");
    } finally {
      setLoading(false);
    }
  };

  const openConfirmDisconnect = (channelId) => {
    const channel = channels.find((ch) => ch.id === channelId);
    if (channel) {
      setChannelToDisconnect(channel);
      setIsConfirmOpen(true);
    }
  };

  const confirmDisconnect = () => {
    setChannels(
      channels.map((ch) =>
        ch.id === channelToDisconnect.id
          ? {
              ...ch,
              status: "Chưa kết nối",
              connectedDate: null,
              apiKey: "",
              apiSecret: ""
            }
          : ch
      )
    );
    setIsConfirmOpen(false);
    setChannelToDisconnect(null);
    alert("Đã ngắt kết nối!");
  };

  const cancelDisconnect = () => {
    setIsConfirmOpen(false);
    setChannelToDisconnect(null);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Đã kết nối":
        return (
          <span className="inline-flex items-center px-2 py-1 text-xs font-semibold bg-green-100 text-green-800 rounded-full">
            <CheckCircleIcon className="w-3 h-3 mr-1" />
            {status}
          </span>
        );
      case "Lỗi kết nối":
        return (
          <span className="inline-flex items-center px-2 py-1 text-xs font-semibold bg-red-100 text-red-800 rounded-full">
            <ExclamationTriangleIcon className="w-3 h-3 mr-1" />
            {status}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2 py-1 text-xs font-semibold bg-yellow-100 text-yellow-800 rounded-full">
            Chưa kết nối
          </span>
        );
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">
            Kết nối kênh bán
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Quản lý và đồng bộ dữ liệu từ các kênh bán hàng đa kênh.
          </p>
        </div>
        <button
          onClick={() =>
            openConnectModal({
              id: 0,
              name: "Kênh mới",
              status: "Chưa kết nối"
            })
          }
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <PlusIcon className="w-4 h-4 mr-2" />
          Thêm kênh
        </button>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Tìm kiếm kênh bán..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Kênh bán
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Trạng thái
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Ngày kết nối
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Hành động
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredChannels.map((ch) => (
              <tr key={ch.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                      {/* Placeholder icon, có thể thay bằng logo thực */}
                      <span className="text-xs font-bold text-blue-600">
                        {ch.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {ch.name}
                      </div>
                      <div className="text-xs text-gray-500">
                        {ch.apiKey || "Chưa cấu hình"}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {getStatusBadge(ch.status)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {ch.connectedDate || "-"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    {ch.status === "Đã kết nối" ? (
                      <>
                        <button
                          onClick={() => openConnectModal(ch)}
                          className="text-blue-600 hover:text-blue-900 p-1 -m-1 rounded"
                          title="Chỉnh sửa"
                        >
                          <PencilIcon className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openConfirmDisconnect(ch.id)}
                          className="text-red-600 hover:text-red-900 p-1 -m-1 rounded"
                          title="Ngắt kết nối"
                        >
                          <XMarkIcon className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => openConnectModal(ch)}
                        className="inline-flex items-center px-3 py-1 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                      >
                        Kết nối
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {filteredChannels.length === 0 && (
              <tr>
                <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
                  Không tìm thấy kênh nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Connection Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {currentChannel?.id === 0
                  ? "Thêm kênh mới"
                  : `Kết nối ${currentChannel?.name}`}
              </h3>
              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              )}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  API Key
                </label>
                <input
                  type="text"
                  name="apiKey"
                  value={formData.apiKey}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="Nhập API Key"
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  API Secret
                </label>
                <input
                  type="password"
                  name="apiSecret"
                  value={formData.apiSecret}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="Nhập API Secret"
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  Hủy
                </button>
                <button
                  onClick={handleConnect}
                  disabled={loading}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                >
                  {loading ? "Đang kết nối..." : "Kết nối"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {isConfirmOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                <ExclamationTriangleIcon
                  className="h-6 w-6 text-red-600"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-3 text-center sm:mt-5">
                <h3 className="text-lg font-medium text-gray-900">
                  Ngắt kết nối {channelToDisconnect?.name}?
                </h3>
                <p className="mt-4 text-sm text-gray-500">
                  Bạn có chắc muốn ngắt kết nối kênh này? Hành động này không
                  thể hoàn tác.
                </p>
              </div>
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={cancelDisconnect}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  Hủy
                </button>
                <button
                  onClick={confirmDisconnect}
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  Xác nhận
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default KetNoiKenhBan;
