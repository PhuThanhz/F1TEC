import { useState, useEffect } from "react"; // Thêm useEffect
import CompanyCreatePage from "../components/CompanyCreatePage";
import CompanyDetailPage from "../components/CompanyDetailPage";
import { Search, Building2, Users, Target, TrendingUp, Plus, Eye, Trash2, Briefcase, Award, Activity, BarChart3 } from "lucide-react";

const LOCAL_STORAGE_KEY = "company_overview_data";

export default function CompanyOverviewPage() {
  const [showCreate, setShowCreate] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(null);

  // Dữ liệu mẫu ban đầu (chỉ dùng nếu localStorage trống)
  const defaultCompanies = [
    { 
      id: 1, 
      name: "Công ty Cổ phần Công nghệ 1", 
      employees: 1200, 
      departments: 12,
      strategies: 3,
      goals: 24,
      completion: 85
    },
    { 
      id: 2, 
      name: "Công ty Cổ phần Công nghệ 2", 
      employees: 850, 
      departments: 8,
      strategies: 5,
      goals: 18,
      completion: 72
    },
    { 
      id: 3, 
      name: "Công ty Cổ phần Công nghệ 3", 
      employees: 2100, 
      departments: 15,
      strategies: 4,
      goals: 32,
      completion: 91
    },
    { 
      id: 4, 
      name: "Công ty Cổ phần Công nghệ 4", 
      employees: 650, 
      departments: 10,
      strategies: 2,
      goals: 15,
      completion: 68
    },
  ];

  // Lấy dữ liệu từ localStorage, nếu không có thì dùng dữ liệu mẫu
  const [companies, setCompanies] = useState(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Lỗi parse localStorage:", e);
      }
    }
    return defaultCompanies;
  });

  // Lưu vào localStorage mỗi khi companies thay đổi
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(companies));
  }, [companies]);

  // Tính toán summary dựa trên dữ liệu thực tế
  const summary = {
    strategies: companies.reduce((sum, c) => sum + c.strategies, 0),
    goals: companies.reduce((sum, c) => sum + c.goals, 0),
    departments: companies.reduce((sum, c) => sum + c.departments, 0),
    completionRate: companies.length > 0
      ? Math.round(companies.reduce((sum, c) => sum + c.completion, 0) / companies.length)
      : 0,
  };

  const handleAddCompany = (newCompany) => {
    const company = {
      id: Date.now(), // ID duy nhất
      departments: 0,
      strategies: 0,
      goals: 0,
      completion: 0,
      ...newCompany,
    };
    setCompanies((prev) => [...prev, company]);
    setShowCreate(false);
  };

  const handleDeleteCompany = (id) => {
    setCompanies((prev) => prev.filter((c) => c.id !== id));
    setShowDeleteModal(null);
  };

  const filteredCompanies = companies.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (selectedCompany) {
    return (
      <CompanyDetailPage
        company={selectedCompany}
        onBack={() => setSelectedCompany(null)}
      />
    );
  }

  if (showCreate) {
    return (
      <CompanyCreatePage
        onCancel={() => setShowCreate(false)}
        onSubmit={handleAddCompany}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg shadow-blue-500/30">
                  <Building2 className="w-7 h-7 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-slate-900">
                  Quản lý Công ty
                </h1>
              </div>
              <p className="text-slate-600 ml-12">
                Tổng quan và phân tích hiệu suất hoạt động doanh nghiệp
              </p>
            </div>
            <button
              onClick={() => setShowCreate(true)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-200"
            >
              <Plus className="w-5 h-5" />
              Thêm công ty mới
            </button>
          </div>
        </div>

        {/* KPI Cards - DỮ LIỆU THỰC TẾ TỪ LOCALSTORAGE */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <KpiCard 
            title="Chiến lược" 
            value={summary.strategies} 
            icon={<Target className="w-6 h-6" />}
            color="blue"
            description="Đang triển khai"
          />
          <KpiCard 
            title="Mục tiêu" 
            value={summary.goals} 
            icon={<Award className="w-6 h-6" />}
            color="emerald"
            description="Đang theo dõi"
          />
          <KpiCard 
            title="Phòng ban" 
            value={summary.departments} 
            icon={<Briefcase className="w-6 h-6" />}
            color="violet"
            description="Đang hoạt động"
          />
          <KpiCard
            title="Hoàn thành"
            value={`${summary.completionRate}%`}
            icon={<TrendingUp className="w-6 h-6" />}
            color="amber"
            description="Trung bình các công ty"
          />
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm kiếm công ty..."
              className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition-shadow"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Company Grid */}
        {filteredCompanies.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredCompanies.map((company) => (
              <CompanyCard
                key={company.id}
                company={company}
                onView={() => setSelectedCompany(company)}
                onDelete={() => setShowDeleteModal(company.id)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-16 text-center">
            <div className="inline-flex p-5 bg-slate-100 rounded-2xl mb-4">
              <Building2 className="w-12 h-12 text-slate-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Không tìm thấy công ty</h3>
            <p className="text-slate-600">Thử tìm kiếm với từ khóa khác hoặc thêm công ty mới</p>
          </div>
        )}

        {/* Delete Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
              <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <Trash2 className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 text-center mb-3">
                Xác nhận xóa công ty
              </h3>
              <p className="text-slate-600 text-center mb-8 leading-relaxed">
                Bạn có chắc chắn muốn xóa công ty này không? Hành động này không thể hoàn tác.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(null)}
                  className="flex-1 px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors"
                >
                  Hủy bỏ
                </button>
                <button
                  onClick={() => handleDeleteCompany(showDeleteModal)}
                  className="flex-1 px-5 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl shadow-lg shadow-red-500/30 transition-all"
                >
                  Xóa công ty
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function KpiCard({ title, value, icon, color, description }) {
  const colorStyles = {
    blue: {
      bg: "bg-blue-50",
      icon: "bg-gradient-to-br from-blue-500 to-blue-600",
      text: "text-blue-600"
    },
    emerald: {
      bg: "bg-emerald-50",
      icon: "bg-gradient-to-br from-emerald-500 to-emerald-600",
      text: "text-emerald-600"
    },
    violet: {
      bg: "bg-violet-50",
      icon: "bg-gradient-to-br from-violet-500 to-violet-600",
      text: "text-violet-600"
    },
    amber: {
      bg: "bg-amber-50",
      icon: "bg-gradient-to-br from-amber-500 to-amber-600",
      text: "text-amber-600"
    }
  };

  const style = colorStyles[color];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-all duration-200 group">
      <div className="flex items-start justify-between mb-4">
        <div className={`${style.icon} p-3 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200`}>
          {icon}
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium text-slate-600">{title}</p>
        <p className="text-3xl font-bold text-slate-900">{value}</p>
        <p className={`text-xs font-medium ${style.text}`}>{description}</p>
      </div>
    </div>
  );
}

function CompanyCard({ company, onView, onDelete }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 group">
      {/* Header */}
      <div className="flex items-start justify-between mb-5 pb-5 border-b border-slate-100">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
            {company.name}
          </h3>
          <div className="flex items-center gap-2 text-slate-600">
            <Users className="w-4 h-4" />
            <span className="text-sm font-medium">{company.employees.toLocaleString()} nhân viên</span>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-lg text-xs font-semibold ${
          company.completion >= 80 ? 'bg-emerald-100 text-emerald-700' :
          company.completion >= 60 ? 'bg-blue-100 text-blue-700' :
          'bg-amber-100 text-amber-700'
        }`}>
          {company.completion >= 80 ? 'Xuất sắc' : company.completion >= 60 ? 'Tốt' : 'Cần cải thiện'}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <StatBox
          icon={<Briefcase className="w-4 h-4" />}
          label="Phòng ban"
          value={company.departments}
          color="violet"
        />
        <StatBox
          icon={<Target className="w-4 h-4" />}
          label="Chiến lược"
          value={company.strategies}
          color="blue"
        />
        <StatBox
          icon={<Award className="w-4 h-4" />}
          label="Mục tiêu"
          value={company.goals}
          color="emerald"
        />
      </div>

      {/* Progress Section */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-slate-700">Tiến độ hoàn thành</span>
          <span className="text-sm font-bold text-slate-900">{company.completion}%</span>
        </div>
        <div className="relative h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className={`absolute inset-y-0 left-0 rounded-full transition-all duration-700 ${
              company.completion >= 80 ? 'bg-gradient-to-r from-emerald-500 to-emerald-600' :
              company.completion >= 60 ? 'bg-gradient-to-r from-blue-500 to-blue-600' :
              'bg-gradient-to-r from-amber-500 to-amber-600'
            }`}
            style={{ width: `${company.completion}%` }}
          >
            <div className="absolute inset-0 bg-white/20"></div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={onView}
          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 transition-all"
        >
          <Eye className="w-4 h-4" />
          Xem chi tiết
        </button>
        <button
          onClick={onDelete}
          className="px-4 py-2.5 bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-600 rounded-xl transition-all group/delete"
        >
          <Trash2 className="w-4 h-4 group-hover/delete:scale-110 transition-transform" />
        </button>
      </div>
    </div>
  );
}

function StatBox({ icon, label, value, color }) {
  const colorStyles = {
    blue: "bg-blue-50 text-blue-600",
    emerald: "bg-emerald-50 text-emerald-600",
    violet: "bg-violet-50 text-violet-600"
  };

  return (
    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 hover:border-slate-200 transition-colors">
      <div className={`inline-flex p-1.5 rounded-lg mb-2 ${colorStyles[color]}`}>
        {icon}
      </div>
      <p className="text-xs text-slate-600 mb-1">{label}</p>
      <p className="text-xl font-bold text-slate-900">{value}</p>
    </div>
  );
}