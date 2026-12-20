import { useState } from "react";

import { FiTruck, FiSearch, FiSidebar, FiX } from "react-icons/fi";

import { adminMenu } from "../../config/adminMenu";
import SidebarMenuItem from "./SidebarMenuItem";

const AdminSidebar = ({ collapsed, mobileOpen, onClose }) => {
  const [search, setSearch] = useState("");

  const filteredMenu = adminMenu.filter((item) => {
    const matchesTitle = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesChildren = item.children?.some((child) =>
      child.title.toLowerCase().includes(search.toLowerCase()),
    );

    return matchesTitle || matchesChildren;
  });

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <aside
        className={`
          fixed right-0 top-0 z-50
          flex h-dvh flex-col
          border-l border-slate-200
          bg-white shadow-sm
          transition-all duration-300
          ${collapsed ? "lg:w-[84px]" : "lg:w-[270px]"}
          w-[270px]
          ${mobileOpen ? "translate-x-0" : "translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* Logo */}
        <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-slate-100 px-5">
          <div
            className={`flex items-center gap-3 ${
              collapsed ? "lg:mx-auto" : ""
            }`}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-600/20">
              <FiTruck size={24} />
            </div>

            {!collapsed && (
              <div className="hidden min-w-0 lg:block">
                <h1 className="text-sm font-extrabold text-slate-800">
                  همراه خودرو
                </h1>
                <p className="mt-1 text-[10px] text-slate-400">
                  سامانه مدیریت هوشمند خودرو
                </p>
              </div>
            )}

            <div className="lg:hidden">
              <h1 className="text-sm font-extrabold text-slate-800">
                همراه خودرو
              </h1>
              <p className="mt-1 text-[10px] text-slate-400">سامانه مدیریت</p>
            </div>
          </div>

          {/* Mobile Close */}
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 lg:hidden"
            aria-label="بستن منو"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Search */}
        {!collapsed && (
          <div className="hidden px-4 py-4 lg:block">
            <div className="relative">
              <FiSearch
                size={17}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="جستجو در منو..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pr-10 pl-3 text-xs outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="custom-scrollbar flex-1 overflow-y-auto px-3 py-3">
          {!collapsed && (
            <p className="mb-3 px-3 text-[10px] font-bold text-slate-400">
              منوی اصلی
            </p>
          )}

          <div className="space-y-1">
            {filteredMenu.map((item) => (
              <SidebarMenuItem
                key={item.title}
                item={item}
                collapsed={collapsed}
                onNavigate={onClose}
              />
            ))}
          </div>

          {filteredMenu.length === 0 && (
            <p className="py-8 text-center text-xs text-slate-400">
              موردی پیدا نشد.
            </p>
          )}
        </nav>

        {/* Sidebar Bottom */}
        <div className="shrink-0 border-t border-slate-100 p-3">
          <div
            className={`flex items-center gap-3 rounded-xl bg-slate-50 p-3 ${
              collapsed ? "lg:justify-center" : ""
            }`}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
              م
            </div>

            {!collapsed && (
              <div className="hidden min-w-0 lg:block">
                <p className="truncate text-xs font-bold text-slate-700">
                  مدیر سیستم
                </p>
                <p className="mt-1 text-[10px] text-slate-400">مدیر کل</p>
              </div>
            )}

            <div className="min-w-0 lg:hidden">
              <p className="text-xs font-bold text-slate-700">مدیر سیستم</p>
              <p className="mt-1 text-[10px] text-slate-400">مدیر کل</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
