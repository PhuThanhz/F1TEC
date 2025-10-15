import { useState } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import MainContent from "../components/MainContent";

export default function CommonLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [openMenus, setOpenMenus] = useState({});

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const toggleSubmenu = (menu) =>
    setOpenMenus((prev) => ({ ...prev, [menu]: !prev[menu] }));
  const handleSidebarCollapse = (collapsed) => setIsSidebarCollapsed(collapsed);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col overflow-hidden">
      <Header toggleSidebar={toggleSidebar} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          isOpen={isSidebarOpen}
          toggleSidebar={toggleSidebar}
          openMenus={openMenus}
          toggleSubmenu={toggleSubmenu}
          onCollapse={handleSidebarCollapse}
        />
        <MainContent
          isSidebarOpen={isSidebarOpen}
          isSidebarCollapsed={isSidebarCollapsed}
          toggleSidebar={toggleSidebar}
          className="flex-1 bg-white shadow-sm"
        >
          {children}
        </MainContent>
      </div>
    </div>
  );
}
