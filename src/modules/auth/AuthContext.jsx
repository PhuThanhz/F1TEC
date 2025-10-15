import { createContext, useContext, useState } from "react";

// 🧩 1️⃣ Tạo context
const AuthContext = createContext();

// 🧩 2️⃣ Tạo provider để bọc toàn bộ app
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // user = { name, role }

  // 🧠 Hàm đăng nhập giả lập — sau này thay bằng API thật
  const login = (role = "admin") => {
    const mockUser = { name: "Demo User", role };
    setUser(mockUser);
  };

  // 🧠 Hàm đăng xuất
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// 🧩 3️⃣ Custom hook để dùng trong mọi component
export const useAuth = () => useContext(AuthContext);
