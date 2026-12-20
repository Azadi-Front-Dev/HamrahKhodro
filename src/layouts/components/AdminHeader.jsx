
import { useEffect, useState } from "react";

import {
  FiMenu,
  FiSearch,
  FiMaximize2,
  FiCalendar,
  FiClock,
} from "react-icons/fi";

import NotificationDropdown from "./NotificationDropdown";
import ProfileDropdown from "./ProfileDropdown";

const AdminHeader = ({
  onToggleSidebar,
  onOpenMobileSidebar,
}) => {
  const [dateTime, setDateTime] = useState(new Date());
  const [search, setSearch] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setDateTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const date = new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(dateTime);

  const time = new Intl.DateTimeFormat("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(dateTime);

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-[70px] shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-7">

      {/* Right Section */}
      <div className="flex min-w-0 items-center gap-2">

        {/* Mobile Sidebar Button */}
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="باز کردن منو"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <FiMenu size={21} />
        </button>

        {/* Desktop Sidebar Toggle */}
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="تغییر وضعیت منو"
          className="hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-50 lg:flex"
        >
          <FiMenu size={19} />
        </button>

        {/* Search */}
        <div className="relative hidden w-[220px] md:block lg:w-[300px] xl:w-[380px]">
          <FiSearch
            size={17}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جستجو در بخش‌های سامانه..."
            className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pr-10 pl-3 text-xs outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
          />
        </div>

      </div>

      {/* Left Section */}
      <div className="flex shrink-0 items-center gap-2">

        {/* Date */}
        <div className="hidden items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-slate-500 xl:flex">
          <FiCalendar size={15} />

          <span className="text-[11px]">
            {date}
          </span>
        </div>

        {/* Time */}
        <div className="hidden items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-slate-500 lg:flex">
          <FiClock size={15} />

          <span className="text-[11px] tabular-nums">
            {time}
          </span>
        </div>

        {/* Fullscreen */}
        <button
          type="button"
          onClick={handleFullscreen}
          aria-label="تمام صفحه"
          className="hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 sm:flex"
        >
          <FiMaximize2 size={17} />
        </button>

        {/* Notifications */}
        <NotificationDropdown />

        {/* Profile */}
        <div className="border-r border-slate-200 pr-2">
          <ProfileDropdown />
        </div>

      </div>

    </header>
  );
};

export default AdminHeader;
