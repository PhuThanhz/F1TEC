// src/modules/transportation/index.js (hoặc file export tương ứng)
export { default as Overview } from "./page/Overview";
export { default as TransportationPage } from "./page/Transportation"; // FIX: Đổi tên export thành TransportationPage
export { default as CODManagement } from "./page/CODManagement";
export { default as PackagingPage } from "./page/Packaging"; // FIX: Đổi tên export thành PackagingPage
// Xóa dòng export TransportationPage từ "./TransportationPage" nếu file đó không tồn tại, tránh duplicate
