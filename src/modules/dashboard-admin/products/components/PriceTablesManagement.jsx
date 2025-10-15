// components/PriceTablesManagement.js
import React, { useState } from "react";
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  CheckCircleIcon,
  ArrowLeftIcon,
  DocumentTextIcon,
  UserGroupIcon,
  BuildingOfficeIcon,
  MapPinIcon,
  UsersIcon
} from "@heroicons/react/24/outline";

// Price Table Form Component
const PriceTableForm = ({ onSubmit, onBack, editingTable = null }) => {
  const [form, setForm] = useState({
    name: "",
    description: "",
    startDate: "",
    startTime: "00:00",
    endDate: "",
    endTime: "23:59",
    endDateEnabled: false,
    applyProductsLater: false,
    customerScope: "all",
    branchScope: "all",
    areaScope: "all",
    employeeScope: "all"
  });

  React.useEffect(() => {
    const now = new Date();
    const today = now.toISOString().split("T")[0];
    const currentTime = now.toTimeString().split(" ")[0].slice(0, 5);

    if (editingTable) {
      setForm({
        name: editingTable.name,
        description: editingTable.description || "",
        startDate: editingTable.startDateTime.split(" ")[0],
        startTime:
          editingTable.startDateTime.split(" ")[1]?.slice(0, 5) || currentTime,
        endDate: editingTable.endDateTime
          ? editingTable.endDateTime.split(" ")[0]
          : today,
        endTime: editingTable.endDateTime
          ? editingTable.endDateTime.split(" ")[1]?.slice(0, 5)
          : "23:59",
        endDateEnabled: !!editingTable.endDateTime,
        applyProductsLater: editingTable.applyProductsLater || false,
        customerScope: editingTable.customerScope || "all",
        branchScope: editingTable.branchScope || "all",
        areaScope: editingTable.areaScope || "all",
        employeeScope: editingTable.employeeScope || "all"
      });
    } else {
      setForm((prev) => ({
        ...prev,
        startDate: today,
        startTime: currentTime,
        endDate: today,
        name: "",
        description: ""
      }));
    }
  }, [editingTable]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = () => {
    if (!form.name || !form.startDate) return;
    const newTable = {
      id: editingTable ? editingTable.id : Date.now(),
      ...form,
      startDateTime: `${form.startDate} ${form.startTime}`,
      endDateTime: form.endDateEnabled
        ? `${form.endDate} ${form.endTime}`
        : null,
      products: []
    };
    onSubmit(newTable);
  };

  const title = editingTable ? "Chỉnh sửa bảng giá" : "Tạo bảng giá mới";

  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Thông tin cơ bản */}
              <div className="border-b border-gray-200 pb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Thông tin cơ bản
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tên bảng giá <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="VD: Bảng giá mùa hè 2025"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mô tả
                    </label>
                    <textarea
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      rows={3}
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="Mô tả..."
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Thời gian bắt đầu{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        name="startDate"
                        value={form.startDate}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      />
                      <label className="block text-sm font-medium text-gray-700 mt-2">
                        Giờ bắt đầu
                      </label>
                      <input
                        type="time"
                        name="startTime"
                        value={form.startTime}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between mb-2">
                        <label className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            name="endDateEnabled"
                            checked={form.endDateEnabled}
                            onChange={handleChange}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-sm font-medium text-gray-700">
                            Đặt thời gian kết thúc
                          </span>
                        </label>
                      </div>

                      {form.endDateEnabled ? (
                        <>
                          <input
                            type="date"
                            name="endDate"
                            value={form.endDate}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          />
                          <label className="block text-sm font-medium text-gray-700 mt-2">
                            Giờ kết thúc
                          </label>
                          <input
                            type="time"
                            name="endTime"
                            value={form.endTime}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          />
                        </>
                      ) : (
                        <div className="h-32 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
                          <p className="text-sm text-gray-500">
                            Không giới hạn thời gian
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Sản phẩm áp dụng */}
              <div className="border-b border-gray-200 pb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Sản phẩm áp dụng
                </h2>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="applyProductsLater"
                      checked={form.applyProductsLater}
                      onChange={handleChange}
                      className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <span className="text-sm font-medium text-gray-700">
                        Thêm sản phẩm sau
                      </span>
                      <p className="text-xs text-gray-500 mt-1">
                        Bạn có thể thêm và cấu hình sản phẩm sau khi tạo bảng
                        giá
                      </p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Phạm vi áp dụng header */}
              <div className="text-center bg-blue-50 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-blue-900 mb-2">
                  Phạm vi áp dụng
                </h3>
                <p className="text-xs text-blue-700">Tùy chọn</p>
              </div>

              {/* Khách hàng */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-gray-700 font-medium text-sm">
                  <UserGroupIcon className="w-4 h-4" />
                  <span>Khách hàng</span>
                </div>
                <div className="space-y-2 pl-6">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="customerScope"
                      value="all"
                      checked={form.customerScope === "all"}
                      onChange={handleChange}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">
                      Tất cả khách hàng
                    </span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="customerScope"
                      value="selected"
                      checked={form.customerScope === "selected"}
                      onChange={handleChange}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">
                      Chọn khách hàng cụ thể
                    </span>
                  </label>
                </div>
              </div>

              {/* Chi nhánh */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-gray-700 font-medium text-sm">
                  <BuildingOfficeIcon className="w-4 h-4" />
                  <span>Chi nhánh</span>
                </div>
                <div className="space-y-2 pl-6">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="branchScope"
                      value="all"
                      checked={form.branchScope === "all"}
                      onChange={handleChange}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">
                      Tất cả chi nhánh
                    </span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="branchScope"
                      value="selected"
                      checked={form.branchScope === "selected"}
                      onChange={handleChange}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">
                      Chọn chi nhánh cụ thể
                    </span>
                  </label>
                </div>
              </div>

              {/* Khu vực */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-gray-700 font-medium text-sm">
                  <MapPinIcon className="w-4 h-4" />
                  <span>Khu vực</span>
                </div>
                <div className="space-y-2 pl-6">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="areaScope"
                      value="all"
                      checked={form.areaScope === "all"}
                      onChange={handleChange}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">
                      Tất cả khu vực
                    </span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="areaScope"
                      value="selected"
                      checked={form.areaScope === "selected"}
                      onChange={handleChange}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">
                      Chọn khu vực cụ thể
                    </span>
                  </label>
                </div>
              </div>

              {/* Nhân viên */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-gray-700 font-medium text-sm">
                  <UsersIcon className="w-4 h-4" />
                  <span>Nhân viên</span>
                </div>
                <div className="space-y-2 pl-6">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="employeeScope"
                      value="all"
                      checked={form.employeeScope === "all"}
                      onChange={handleChange}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">
                      Tất cả nhân viên
                    </span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="employeeScope"
                      value="selected"
                      checked={form.employeeScope === "selected"}
                      onChange={handleChange}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">
                      Chọn nhân viên cụ thể
                    </span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onBack}
              className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Hủy
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!form.name || !form.startDate}
              className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <DocumentTextIcon className="w-4 h-4" />
              {editingTable ? "Cập nhật bảng giá" : "Tạo bảng giá"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Price Tables List Component
const PriceTablesList = ({
  priceTables,
  onEdit,
  onDelete,
  onCreateNew,
  onBack
}) => {
  const formatDateTime = (dateTime) => {
    if (!dateTime) return "Không giới hạn";
    const [date, time] = dateTime.split(" ");
    return (
      <div className="flex flex-col">
        <span className="font-medium">{date}</span>
        <span className="text-xs text-gray-500">{time}</span>
      </div>
    );
  };

  const handleDeletePriceTable = (table) => {
    const confirm = window.confirm("Bạn có chắc chắn muốn xóa bảng giá này?");
    if (confirm) {
      onDelete(table);
    }
  };

  const Button = ({
    children,
    variant = "primary",
    size = "md",
    onClick,
    disabled = false,
    className = "",
    ...props
  }) => {
    const baseClasses =
      "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
    const sizeClasses =
      size === "sm" ? "px-3 py-1.5 text-sm" : "px-4 py-2.5 text-sm";
    let variantClasses;

    switch (variant) {
      case "primary":
        variantClasses =
          "bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow focus:ring-blue-500";
        break;
      case "ghost":
        variantClasses = "text-gray-600 hover:bg-gray-100 hover:text-gray-900";
        break;
      default:
        variantClasses = "bg-gray-200 text-gray-800 hover:bg-gray-300";
    }

    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBack} size="sm">
              <ArrowLeftIcon className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Quản lý bảng giá
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Tạo và quản lý các bảng giá cho sản phẩm của bạn
              </p>
            </div>
          </div>
          <Button onClick={onCreateNew} variant="primary">
            <PlusIcon className="w-5 h-5 mr-2" />
            Tạo bảng giá mới
          </Button>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
          {priceTables.length === 0 ? (
            <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-b-2xl">
              <CheckCircleIcon className="w-16 h-16 mx-auto mb-6 text-gray-400" />
              <p className="text-gray-500 text-lg mb-4">Chưa có bảng giá nào</p>
              <Button onClick={onCreateNew}>Tạo bảng giá đầu tiên</Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Tên bảng giá
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Thời gian áp dụng
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Phạm vi áp dụng
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Hành động
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {priceTables.map((table) => (
                    <tr
                      key={table.id}
                      className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                            <DocumentTextIcon className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {table.name}
                            </div>
                            <div className="text-xs text-gray-500">
                              ID: {table.id}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm">
                            <span className="text-gray-500">Từ:</span>
                            {formatDateTime(table.startDateTime)}
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <span className="text-gray-500">Đến:</span>
                            {table.endDateTime ? (
                              formatDateTime(table.endDateTime)
                            ) : (
                              <span className="text-green-600 font-medium">
                                Không giới hạn
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-2">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              table.customerScope === "all"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-orange-100 text-orange-700"
                            }`}
                          >
                            KH:{" "}
                            {table.customerScope === "all"
                              ? "Tất cả"
                              : "Tùy chọn"}
                          </span>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              table.branchScope === "all"
                                ? "bg-purple-100 text-purple-700"
                                : "bg-orange-100 text-orange-700"
                            }`}
                          >
                            CN:{" "}
                            {table.branchScope === "all"
                              ? "Tất cả"
                              : "Tùy chọn"}
                          </span>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              table.areaScope === "all"
                                ? "bg-green-100 text-green-700"
                                : "bg-orange-100 text-orange-700"
                            }`}
                          >
                            KV:{" "}
                            {table.areaScope === "all" ? "Tất cả" : "Tùy chọn"}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onEdit(table)}
                          >
                            <PencilIcon className="w-4 h-4 text-blue-600" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeletePriceTable(table)}
                          >
                            <TrashIcon className="w-4 h-4 text-red-600" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Price Tables Management Component
const PriceTablesManagement = ({ priceTables, setPriceTables, onBack }) => {
  const [currentSubView, setCurrentSubView] = useState("list");
  const [editingPriceTable, setEditingPriceTable] = useState(null);

  const handleEdit = (table) => {
    setEditingPriceTable(table);
    setCurrentSubView("form");
  };

  const handleCreateNew = () => {
    setEditingPriceTable(null);
    setCurrentSubView("form");
  };

  const handleDelete = (table) => {
    setPriceTables((prev) => prev.filter((t) => t.id !== table.id));
  };

  const handleFormSubmit = (newTable) => {
    if (editingPriceTable) {
      setPriceTables((prev) =>
        prev.map((t) => (t.id === newTable.id ? newTable : t))
      );
    } else {
      setPriceTables((prev) => [...prev, newTable]);
    }
    setEditingPriceTable(null);
    setCurrentSubView("list");
  };

  const handleFormBack = () => {
    setEditingPriceTable(null);
    setCurrentSubView("list");
  };

  if (currentSubView === "form") {
    return (
      <PriceTableForm
        onSubmit={handleFormSubmit}
        onBack={handleFormBack}
        editingTable={editingPriceTable}
      />
    );
  }

  return (
    <PriceTablesList
      priceTables={priceTables}
      onEdit={handleEdit}
      onDelete={handleDelete}
      onCreateNew={handleCreateNew}
      onBack={onBack}
    />
  );
};

export default PriceTablesManagement;
