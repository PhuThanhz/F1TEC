import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function LogoutPage() {
  const navigate = useNavigate();

  useEffect(() => {
    // ✅ Xóa dữ liệu đăng nhập
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userRole");

    // ✅ Báo cho toàn app biết là trạng thái đăng nhập đã thay đổi
    window.dispatchEvent(new Event("roleChanged"));

    // ✅ Điều hướng về trang login
    const timer = setTimeout(() => {
      navigate("/login", { replace: true });
    }, 100); // chỉ cần delay nhẹ để App kịp cập nhật

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="p-6 bg-white rounded-lg shadow text-center">
        <p className="text-gray-700 font-medium">Đang đăng xuất...</p>
      </div>
    </div>
  );
}
