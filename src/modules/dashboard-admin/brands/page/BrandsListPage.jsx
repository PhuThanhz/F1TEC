// BrandsListPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  PlusIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  ArrowDownTrayIcon,
  XMarkIcon,
  BuildingOfficeIcon,
  FunnelIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ArrowLeftIcon
} from "@heroicons/react/24/outline";
import { CheckIcon } from "@heroicons/react/24/outline";

// Brands Add Form Component
const BrandsAddForm = ({ onSubmit, onBack }) => {
  const [formData, setFormData] = useState({
    brand_name: "",
    description: "",
    logo_url: null,
    status: "active",
    contact_email: "",
    contact_phone: ""
  });
  const [logoPreview, setLogoPreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const statusOptions = [
    { value: "active", label: "Hoạt động" },
    { value: "inactive", label: "Không hoạt động" }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, logo_url: file }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.brand_name.trim()) {
      newErrors.brand_name = "Tên thương hiệu là bắt buộc";
    }
    if (!formData.logo_url) {
      newErrors.logo_url = "Logo thương hiệu là bắt buộc";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const newBrand = {
        id: Date.now(),
        ...formData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        deleted_at: null // For soft delete
      };
      onSubmit(newBrand);
    } catch (error) {
      alert("Lỗi khi thêm thương hiệu (demo)");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              Thêm thương hiệu mới
            </h1>
            <p className="text-sm text-gray-600">
              Điền thông tin để thêm thương hiệu vào hệ thống
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 1. Thông tin cơ bản */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Thông tin cơ bản
              </h2>
              <div className="space-y-2">
                <label
                  htmlFor="brand_name"
                  className="text-sm font-semibold text-gray-700 block"
                >
                  Tên thương hiệu <span className="text-red-500">*</span>
                </label>
                <input
                  id="brand_name"
                  type="text"
                  name="brand_name"
                  value={formData.brand_name}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm ${
                    errors.brand_name ? "border-red-500" : "border-gray-200"
                  }`}
                  placeholder="Ví dụ: Shiseido, Unilever, Lotus Japan"
                />
                {errors.brand_name && (
                  <p className="text-red-600 text-xs flex items-center">
                    <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                    {errors.brand_name}
                  </p>
                )}
              </div>
              <div className="space-y-2 mt-4">
                <label
                  htmlFor="description"
                  className="text-sm font-semibold text-gray-700 block"
                >
                  Mô tả thương hiệu
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={3}
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm resize-none"
                  placeholder="Dùng để hiển thị phần giới thiệu trong trang chi tiết thương hiệu"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <div className="space-y-2">
                  <label
                    htmlFor="status"
                    className="text-sm font-semibold text-gray-700 block"
                  >
                    Trạng thái <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  >
                    {statusOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="space-y-2 mt-4">
                <label
                  htmlFor="logo_url"
                  className="text-sm font-semibold text-gray-700 block"
                >
                  Logo thương hiệu <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
                      {logoPreview ? (
                        <img
                          src={logoPreview}
                          alt="Logo preview"
                          className="w-full h-full object-cover rounded-full"
                        />
                      ) : (
                        <BuildingOfficeIcon className="w-12 h-12 text-gray-400" />
                      )}
                    </div>
                    {formData.logo_url && (
                      <span className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1">
                        <CheckIcon className="w-4 h-4 text-white" />
                      </span>
                    )}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoChange}
                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                </div>
                {errors.logo_url && (
                  <p className="text-red-600 text-xs mt-1 flex items-center">
                    <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                    {errors.logo_url}
                  </p>
                )}
              </div>
            </div>

            {/* 2. Thông tin liên hệ & đối tác */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Thông tin liên hệ & đối tác
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="contact_email"
                    className="text-sm font-semibold text-gray-700 block"
                  >
                    Email liên hệ
                  </label>
                  <input
                    id="contact_email"
                    type="email"
                    name="contact_email"
                    value={formData.contact_email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                    placeholder="Dành cho NCC hoặc đối tác"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="contact_phone"
                    className="text-sm font-semibold text-gray-700 block"
                  >
                    Số điện thoại
                  </label>
                  <input
                    id="contact_phone"
                    type="tel"
                    name="contact_phone"
                    value={formData.contact_phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                    placeholder="Hotline hoặc số đại diện"
                  />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 justify-end pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center"
                disabled={isSubmitting}
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Đang lưu...
                  </>
                ) : (
                  <>
                    <CheckIcon className="w-4 h-4" />
                    Lưu thương hiệu
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default function BrandsListPage() {
  const navigate = useNavigate();
  const [currentView, setCurrentView] = useState("list"); // "list" or "form"
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilters, setSelectedFilters] = useState({
    status: "all",
    sortBy: "brand_name"
  });
  const [showFilters, setShowFilters] = useState(false);
  const [bulkSelected, setBulkSelected] = useState([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [brands, setBrands] = useState([
    {
      id: 1,
      brand_name: "Morinaga",
      slug: "morinaga",
      description: "Sữa và sản phẩm dinh dưỡng cho trẻ em",
      status: "active",
      logo_url: "https://via.placeholder.com/48x48/FF69B4/FFFFFF?text=Morinaga",
      contact_email: "contact@morinaga.jp",
      contact_phone: "+81-3-1234-5678",
      created_at: "2023-01-15",
      updated_at: "2023-01-15",
      deleted_at: null
    },
    {
      id: 2,
      brand_name: "Manna",
      slug: "manna",
      description: "Sản phẩm trẻ em hoặc bánh kẹo",
      status: "active",
      logo_url: "https://via.placeholder.com/48x48/FFD700/000000?text=Manna",
      contact_email: "",
      contact_phone: "",
      created_at: "2023-02-20",
      updated_at: "2023-02-20",
      deleted_at: null
    },
    {
      id: 3,
      brand_name: "Shinshu",
      slug: "shinshu",
      description: "Xúc xích và thịt chế biến theo công nghệ Nhật",
      status: "inactive",
      logo_url: "https://via.placeholder.com/48x48/228B22/FFFFFF?text=Shinshu",
      contact_email: "",
      contact_phone: "",
      created_at: "2023-03-10",
      updated_at: "2023-03-10",
      deleted_at: null
    },
    {
      id: 4,
      brand_name: "Torayino",
      slug: "torayino",
      description: "Sản phẩm dệt may và vải cao cấp",
      status: "active",
      logo_url: "https://via.placeholder.com/48x48/4ECDC4/FFFFFF?text=Torayino",
      contact_email: "",
      contact_phone: "",
      created_at: "2023-04-05",
      updated_at: "2023-04-05",
      deleted_at: null
    },
    {
      id: 5,
      brand_name: "Meiji",
      slug: "meiji",
      description: "Sữa, chocolate và bánh kẹo",
      status: "active",
      logo_url: "https://via.placeholder.com/48x48/FF1493/FFFFFF?text=Meiji",
      contact_email: "",
      contact_phone: "",
      created_at: "2023-05-12",
      updated_at: "2023-05-12",
      deleted_at: null
    },
    {
      id: 6,
      brand_name: "Refa",
      slug: "refa",
      description: "Mỹ phẩm và thiết bị làm đẹp",
      status: "inactive",
      logo_url: "https://via.placeholder.com/48x48/00FF00/FFFFFF?text=Refa",
      contact_email: "",
      contact_phone: "",
      created_at: "2023-06-18",
      updated_at: "2023-06-18",
      deleted_at: null
    },
    {
      id: 7,
      brand_name: "Nissui",
      slug: "nissui",
      description: "Sản phẩm hải sản đông lạnh",
      status: "active",
      logo_url: "https://via.placeholder.com/48x48/FF0000/FFFFFF?text=Nissui",
      contact_email: "",
      contact_phone: "",
      created_at: "2023-07-22",
      updated_at: "2023-07-22",
      deleted_at: null
    },
    {
      id: 8,
      brand_name: "Popin Cookin",
      slug: "popin-cookin",
      description: "Kẹo làm bánh và sản phẩm vui nhộn",
      status: "active",
      logo_url: "https://via.placeholder.com/48x48/FF6B35/FFFFFF?text=Popin",
      contact_email: "",
      contact_phone: "",
      created_at: "2023-08-30",
      updated_at: "2023-08-30",
      deleted_at: null
    },
    {
      id: 9,
      brand_name: "Royce",
      slug: "royce",
      description: "Chocolate cao cấp Nhật Bản",
      status: "inactive",
      logo_url: "https://via.placeholder.com/48x48/000000/FFFFFF?text=Royce",
      contact_email: "",
      contact_phone: "",
      created_at: "2023-09-14",
      updated_at: "2023-09-14",
      deleted_at: null
    },
    {
      id: 10,
      brand_name: "Hakubaku",
      slug: "hakubaku",
      description: "Mì ăn dặm và thực phẩm trẻ em",
      status: "active",
      logo_url: "https://via.placeholder.com/48x48/0000FF/FFFFFF?text=Hakubaku",
      contact_email: "",
      contact_phone: "",
      created_at: "2023-10-08",
      updated_at: "2023-10-08",
      deleted_at: null
    },
    {
      id: 11,
      brand_name: "Queen Hokkaido",
      slug: "queen-hokkaido",
      description: "Cà chua và rau củ cao cấp từ Hokkaido",
      status: "active",
      logo_url: "https://via.placeholder.com/48x48/8B4513/FFFFFF?text=Queen",
      contact_email: "",
      contact_phone: "",
      created_at: "2023-11-03",
      updated_at: "2023-11-03",
      deleted_at: null
    },
    {
      id: 12,
      brand_name: "Goo.N",
      slug: "goo-n",
      description: "Tã giấy cao cấp",
      status: "inactive",
      logo_url: "https://via.placeholder.com/48x48/FF69B4/FFFFFF?text=Goo.N",
      contact_email: "",
      contact_phone: "",
      created_at: "2023-12-19",
      updated_at: "2023-12-19",
      deleted_at: null
    },
    {
      id: 13,
      brand_name: "Kracie",
      slug: "kracie",
      description: "Sản phẩm dược mỹ phẩm",
      status: "active",
      logo_url: "https://via.placeholder.com/48x48/4ECDC4/FFFFFF?text=Kracie",
      contact_email: "",
      contact_phone: "",
      created_at: "2024-01-25",
      updated_at: "2024-01-25",
      deleted_at: null
    }
  ]);

  // Status options
  const statusOptions = [
    { value: "all", label: "Tất cả trạng thái" },
    { value: "active", label: "Hoạt động" },
    { value: "inactive", label: "Không hoạt động" }
  ];

  const sortOptions = [{ value: "brand_name", label: "Tên thương hiệu" }];

  // Tính toán summary (filter deleted_at null)
  const activeBrandsList = brands.filter((b) => b.deleted_at === null);
  const totalBrands = activeBrandsList.length;
  const activeBrandsCount = activeBrandsList.filter(
    (b) => b.status === "active"
  ).length;
  const inactiveBrandsCount = activeBrandsList.filter(
    (b) => b.status === "inactive"
  ).length;

  // Filtered brands (filter deleted_at null)
  const getFilteredBrands = () => {
    let filtered = activeBrandsList
      .filter(
        (brand) =>
          brand.brand_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          brand.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter(
        (brand) =>
          selectedFilters.status === "all" ||
          brand.status === selectedFilters.status
      );

    // Sort
    filtered.sort((a, b) => {
      switch (selectedFilters.sortBy) {
        case "brand_name":
          return a.brand_name.localeCompare(b.brand_name);
        default:
          return 0;
      }
    });

    return filtered.slice(0, 10); // Limit for demo
  };

  const filteredBrands = getFilteredBrands();

  // Handle filter change
  const handleFilterChange = (key, value) => {
    setSelectedFilters((prev) => ({ ...prev, [key]: value }));
  };

  // Reset filters
  const resetFilters = () => {
    setSearchTerm("");
    setSelectedFilters({
      status: "all",
      sortBy: "brand_name"
    });
  };

  // Bulk select
  const handleBulkSelect = (brandId, checked) => {
    if (checked) {
      setBulkSelected((prev) => [...prev, brandId]);
    } else {
      setBulkSelected((prev) => prev.filter((id) => id !== brandId));
    }
  };

  const selectAll = (checked) => {
    if (checked) {
      setBulkSelected(filteredBrands.map((brand) => brand.id));
    } else {
      setBulkSelected([]);
    }
  };

  const bulkActions = [
    {
      label: "Kích hoạt hàng loạt",
      onClick: () =>
        alert(`Kích hoạt ${bulkSelected.length} thương hiệu (demo)`)
    },
    {
      label: "Vô hiệu hóa hàng loạt",
      onClick: () =>
        alert(`Vô hiệu hóa ${bulkSelected.length} thương hiệu (demo)`)
    },
    {
      label: "Xóa hàng loạt",
      onClick: () => alert(`Xóa ${bulkSelected.length} thương hiệu (demo)`)
    }
  ];

  // Status badge
  const getStatusTag = (status) => {
    const isActive = status === "active";
    return (
      <span
        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
          isActive
            ? "bg-green-100 text-green-800 border border-green-200"
            : "bg-red-100 text-red-800 border border-red-200"
        }`}
      >
        {isActive ? (
          <CheckCircleIcon className="w-3 h-3 mr-1" />
        ) : (
          <ExclamationTriangleIcon className="w-3 h-3 mr-1" />
        )}
        {isActive ? "Hoạt động" : "Không hoạt động"}
      </span>
    );
  };

  // Handle create new brand
  const handleCreateNew = () => {
    setCurrentView("form");
  };

  // Handle add brand submit
  const handleAddBrand = (newBrand) => {
    setBrands((prev) => [...prev, newBrand]);
    alert("Thêm thương hiệu thành công! (demo)");
    setCurrentView("list");
  };

  // Handle back to list
  const handleBackToList = () => {
    setCurrentView("list");
  };

  if (currentView === "form") {
    return (
      <BrandsAddForm onSubmit={handleAddBrand} onBack={handleBackToList} />
    );
  }

  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">
              Danh sách thương hiệu
            </h1>
            <p className="text-gray-600 text-sm">
              Quản lý và theo dõi các thương hiệu trên hệ thống
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => alert("Xuất dữ liệu (demo)")}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
            >
              <ArrowDownTrayIcon className="w-4 h-4 text-green-600" />
              Xuất dữ liệu
            </button>
            <button
              onClick={handleCreateNew}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
            >
              <PlusIcon className="w-4 h-4" />
              Thêm thương hiệu
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
            <div className="flex items-center">
              <BuildingOfficeIcon className="w-8 h-8 text-blue-600 mr-3" />
              <div>
                <p className="text-sm font-medium text-blue-800">
                  Tổng thương hiệu
                </p>
                <p className="text-2xl font-bold text-blue-900">
                  {totalBrands}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-xl border border-green-200">
            <div className="flex items-center">
              <CheckCircleIcon className="w-8 h-8 text-green-600 mr-3" />
              <div>
                <p className="text-sm font-medium text-green-800">Hoạt động</p>
                <p className="text-2xl font-bold text-green-900">
                  {activeBrandsCount}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-red-50 to-red-100 p-4 rounded-xl border border-red-200">
            <div className="flex items-center">
              <ExclamationTriangleIcon className="w-8 h-8 text-red-600 mr-3" />
              <div>
                <p className="text-sm font-medium text-red-800">
                  Không hoạt động
                </p>
                <p className="text-2xl font-bold text-red-900">
                  {inactiveBrandsCount}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter Toggle */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="inline-flex items-center px-4 py-2.5 text-sm font-semibold text-gray-700 bg-white border-2 border-gray-200 rounded-xl hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <FunnelIcon className="w-4 h-4 mr-2" />
            {showFilters ? "Ẩn bộ lọc" : "Thêm điều kiện lọc"}
            <ChevronDownIcon
              className={`w-4 h-4 ml-2 transition-transform duration-200 ${
                showFilters ? "rotate-180" : ""
              }`}
            />
          </button>
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm kiếm theo tên thương hiệu, mô tả..."
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="space-y-4 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg">
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="status-filter"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Trạng thái
                </label>
                <select
                  id="status-filter"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedFilters.status}
                  onChange={(e) => handleFilterChange("status", e.target.value)}
                >
                  {statusOptions.map((status) => (
                    <option key={status.value} value={status.value}>
                      {status.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="sort-by"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Sắp xếp theo
                </label>
                <select
                  id="sort-by"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedFilters.sortBy}
                  onChange={(e) => handleFilterChange("sortBy", e.target.value)}
                >
                  {sortOptions.map((sort) => (
                    <option key={sort.value} value={sort.value}>
                      {sort.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-end pt-4">
              <button
                onClick={resetFilters}
                className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <XMarkIcon className="w-4 h-4 inline mr-2" />
                Reset bộ lọc
              </button>
              <button
                onClick={() => setShowFilters(false)}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Áp dụng
              </button>
            </div>
          </div>
        )}

        {/* Bulk Actions */}
        {bulkSelected.length > 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex justify-between items-center">
            <span className="text-sm text-yellow-800">
              Đã chọn {bulkSelected.length} thương hiệu
            </span>
            <div className="flex gap-2">
              {bulkActions.map((action, index) => (
                <button
                  key={index}
                  onClick={action.onClick}
                  className="px-3 py-1.5 text-xs bg-yellow-200 text-yellow-800 rounded hover:bg-yellow-300 transition-colors"
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <input
                    type="checkbox"
                    checked={
                      bulkSelected.length === filteredBrands.length &&
                      filteredBrands.length > 0
                    }
                    onChange={(e) => selectAll(e.target.checked)}
                    className="rounded"
                  />
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Logo
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Tên thương hiệu
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Mô tả ngắn
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Trạng thái
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredBrands.map((brand) => (
                <tr
                  key={brand.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={bulkSelected.includes(brand.id)}
                      onChange={(e) =>
                        handleBulkSelect(brand.id, e.target.checked)
                      }
                      className="rounded"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <img
                      src={brand.logo_url}
                      alt={brand.brand_name}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    <button
                      onClick={() => navigate(`/brands/details/${brand.id}`)}
                      className="hover:text-blue-600"
                    >
                      {brand.brand_name}
                    </button>
                  </td>
                  <td
                    className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate"
                    title={brand.description}
                  >
                    {brand.description}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {getStatusTag(brand.status)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredBrands.length === 0 && (
          <div className="text-center py-12">
            <BuildingOfficeIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <p className="text-gray-500 mb-4">
              Không tìm thấy thương hiệu nào.
            </p>
            <button
              onClick={handleCreateNew}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Thêm thương hiệu mới
            </button>
          </div>
        )}
      </div>

      {/* Pagination (demo) */}
      {activeBrandsList.length > 10 && (
        <div className="flex justify-between items-center bg-white rounded-2xl shadow-lg p-4">
          <div className="text-sm text-gray-500">
            Hiển thị 1-10 của {activeBrandsList.length} kết quả
          </div>
          <div className="space-x-2">
            <button
              className="px-3 py-2 border rounded-lg disabled:opacity-50"
              disabled
            >
              Trước
            </button>
            <span className="px-3 py-2 bg-blue-100 text-blue-800 rounded-lg">
              1
            </span>
            <button className="px-3 py-2 border rounded-lg">Sau</button>
          </div>
        </div>
      )}
    </div>
  );
}
