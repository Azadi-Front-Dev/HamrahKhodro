import { useState } from "react";
import { FiUser, FiSettings, FiLogOut, FiChevronDown } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const ProfileDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsOpen(false);

    // پاک کردن اطلاعات احراز هویت
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/Signin");
  };

  return (
    <div className="relative">
      {/* Profile Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label="منوی پروفایل"
        className="flex items-center gap-2 rounded-xl px-2 py-1.5 transition hover:bg-slate-50"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
          <FiUser size={19} />
        </div>

        <div className="hidden text-right sm:block">
          <p className="text-xs font-bold text-slate-700">مدیر سیستم</p>
          <p className="mt-0.5 text-[10px] text-slate-400">مدیر کل</p>
        </div>

        <FiChevronDown
          size={15}
          className={`text-slate-400 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <>
          <button
            type="button"
            aria-label="بستن منوی پروفایل"
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 cursor-default"
          />

          <div className="absolute left-0 top-12 z-50 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
            {/* Profile Info */}
            <div className="border-b border-slate-100 bg-slate-50 px-4 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <FiUser size={20} />
                </div>

                <div>
                  <p className="text-xs font-bold text-slate-800">مدیر سیستم</p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    admin@example.com
                  </p>
                </div>
              </div>
            </div>

            {/* Menu Items */}
            <div className="p-2">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  navigate("/admin/profile");
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-xs text-slate-600 transition hover:bg-blue-50 hover:text-blue-600"
              >
                <FiUser size={17} />
                پروفایل کاربری
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  navigate("/admin/settings");
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-xs text-slate-600 transition hover:bg-blue-50 hover:text-blue-600"
              >
                <FiSettings size={17} />
                تنظیمات حساب
              </button>
            </div>

            {/* Logout */}
            <div className="border-t border-slate-100 p-2">
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-xs text-red-500 transition hover:bg-red-50"
              >
                <FiLogOut size={17} />
                خروج از حساب کاربری
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ProfileDropdown;
