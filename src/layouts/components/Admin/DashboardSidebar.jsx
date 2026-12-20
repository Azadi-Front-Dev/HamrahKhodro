
import { useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";

import { adminMenu } from "../../../config/adminMenu";
import { userMenu } from "../../../config/userMenu";

import SidebarMenuItem from "./SidebarMenuItem";
import Logo from "../../../Components/Logo";
import { useAuth } from "../../../Context/AuthContext";

const DashboardSidebar = ({ collapsed, mobileOpen, onClose }) => {
  const [search, setSearch] = useState("");
  const { user } = useAuth();

  const isAdmin = user?.role === "admin";

  const menu = isAdmin ? adminMenu : userMenu;

  const filteredMenu = menu.filter((item) => {
    const matchesTitle = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesChildren = item.children?.some((child) =>
      child.title.toLowerCase().includes(search.toLowerCase())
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
          fixed right-0 top-0 z-50 flex h-dvh flex-col
          border-l border-slate-200 bg-white shadow-sm
          transition-all duration-300
          ${collapsed ? "lg:w-21" : "lg:w-67"}
          w-67
          ${mobileOpen ? "translate-x-0" : "translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* Logo */}
        <div className="flex h-19 shrink-0 items-center justify-between border-b border-slate-100 px-5">
          <div className={!collapsed ? "" : "hidden"}>
            <Logo />
          </div>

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
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pr-10 pl-3 text-xs outline-none"
              />
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="custom-scrollbar flex-1 overflow-y-auto px-3 py-3">
          {!collapsed && (
            <p className="mb-3 px-3 text-[10px] font-bold text-slate-400">
              {isAdmin ? "مدیریت سامانه" : "منوی کاربری"}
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
              موردی پیدا نشد!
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
              {user?.firstName?.charAt(0) || "ک"}
            </div>

            {!collapsed && (
              <div className="hidden min-w-0 lg:block">
                <p className="truncate text-xs font-bold text-slate-700">
                  {user?.firstName || "کاربر"}
                </p>
                <p className="mt-1 text-[10px] text-slate-400">
                  {isAdmin ? "مدیر سیستم" : "مشتری"}
                </p>
              </div>
            )}

            <div className="min-w-0 lg:hidden">
              <p className="text-xs font-bold text-slate-700">
                {user?.firstName || "کاربر"}
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                {isAdmin ? "مدیر سیستم" : "مشتری"}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default DashboardSidebar;
