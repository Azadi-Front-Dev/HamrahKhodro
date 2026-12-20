
import { useState } from "react";
import {
  FiBell,
  FiCheck,
  FiCheckCircle,
  FiX,
} from "react-icons/fi";

const initialNotifications = [
  {
    id: 1,
    title: "درخواست جدید خدمات خودرو",
    description: "یک درخواست جدید برای سرویس خودرو ثبت شده است.",
    time: "۵ دقیقه پیش",
    unread: true,
  },
  {
    id: 2,
    title: "ثبت‌نام کاربر جدید",
    description: "یک کاربر جدید در سامانه ثبت‌نام کرده است.",
    time: "۲۰ دقیقه پیش",
    unread: true,
  },
  {
    id: 3,
    title: "پرداخت موفق",
    description: "پرداخت فاکتور با موفقیت انجام شد.",
    time: "۱ ساعت پیش",
    unread: false,
  },
];

const NotificationDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = notifications.filter(
    (item) => item.unread
  ).length;

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((item) => ({ ...item, unread: false }))
    );
  };

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, unread: false } : item
      )
    );
  };

  return (
    <div className="relative">
      {/* Notification Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="اعلان‌ها"
        className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
      >
        <FiBell size={19} />

        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <>
          <button
            type="button"
            aria-label="بستن اعلان‌ها"
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 cursor-default"
          />

          <div className="absolute left-0 top-12 z-50 w-[320px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl sm:w-[370px]">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
              <div>
                <h3 className="text-sm font-bold text-slate-800">
                  اعلان‌ها
                </h3>
                <p className="mt-1 text-[11px] text-slate-400">
                  {unreadCount} اعلان خوانده‌نشده
                </p>
              </div>

              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllAsRead}
                    className="flex items-center gap-1 text-[11px] font-medium text-blue-600 hover:text-blue-700"
                  >
                    <FiCheckCircle size={14} />
                    خواندن همه
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="بستن"
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                >
                  <FiX size={16} />
                </button>
              </div>
            </div>

            {/* Notification List */}
            <div className="max-h-[360px] overflow-y-auto">
              {notifications.length > 0 ? (
                notifications.map((item) => (
                  <div
                    key={item.id}
                    className={`flex gap-3 border-b border-slate-100 px-4 py-4 transition hover:bg-slate-50 ${
                      item.unread ? "bg-blue-50/40" : ""
                    }`}
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                      <FiBell size={17} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-bold text-slate-700">
                          {item.title}
                        </h4>

                        {item.unread && (
                          <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-500" />
                        )}
                      </div>

                      <p className="mt-1 text-[11px] leading-5 text-slate-500">
                        {item.description}
                      </p>

                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-[10px] text-slate-400">
                          {item.time}
                        </span>

                        {item.unread && (
                          <button
                            type="button"
                            onClick={() => markAsRead(item.id)}
                            className="flex items-center gap-1 text-[10px] text-blue-600 hover:text-blue-800"
                          >
                            <FiCheck size={13} />
                            خوانده شد
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-10 text-center text-xs text-slate-400">
                  اعلانی برای نمایش وجود ندارد.
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-slate-100 p-3 text-center">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700"
              >
                بستن پنجره اعلان‌ها
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default NotificationDropdown;
