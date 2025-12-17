// src/config/menuItems.js
import { adminMenu } from "./menus/adminMenu";

/* ======================================================
   🧩 MENU DÀNH CHO ADMIN (chỉ giữ phần này)
   ====================================================== */
export const MENU_BY_ROLE = {
  admin: adminMenu,
};

// ✅ Export mặc định để Sidebar vẫn hoạt động
export default adminMenu;
