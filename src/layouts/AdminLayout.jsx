import { useState } from "react";
import { Outlet } from "react-router-dom";

import AdminSidebar from "./components/Admin/AdminSidebar";
import AdminHeader from "./components/Admin/AdminHeader";
import AdminBreadcrumb from "./components/Admin/AdminBreadcrumb";
import DashboardSidebar from "./components/Admin/DashboardSidebar";

const AdminLayout = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarCollapsed((prev) => !prev);
  };

  const openMobileSidebar = () => {
    setMobileSidebarOpen(true);
  };

  const closeMobileSidebar = () => {
    setMobileSidebarOpen(false);
  };

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 text-slate-800">
      {/* Sidebar */}
      {/* <AdminSidebar
        collapsed={sidebarCollapsed}
        mobileOpen={mobileSidebarOpen}
        onClose={closeMobileSidebar}
      /> */}
      <DashboardSidebar
        collapsed={sidebarCollapsed}
        mobileOpen={mobileSidebarOpen}
        onClose={closeMobileSidebar}
      />

      {/* Main Wrapper */}
      <div
        className={` min-h-screen flex flex-col transition-all duration-300 ${sidebarCollapsed ? "lg:mr-21" : "lg:mr-67"}`}
      >
        {/* Header */}
        <AdminHeader
          onToggleSidebar={toggleSidebar}
          onOpenMobileSidebar={openMobileSidebar}
        />

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-5 lg:p-7">
          {/* Breadcrumb */}
          <AdminBreadcrumb />

          {/* Page Content */}
          <div className="mt-5">
            <Outlet />
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 bg-white px-5 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-400">
            <span>© {new Date().getFullYear()} همراه خودرو</span>
            <span>تمامی حقوق محفوظ است</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AdminLayout;
