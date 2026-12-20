import {
  FiGrid,
  FiUser,
  FiUsers,
  FiTool,
  FiLifeBuoy,
  FiMapPin,
  FiCreditCard,
  FiFileText,
  FiBell,
  FiSettings,
  FiCalendar,
  FiClock,
} from "react-icons/fi";
import { FaCar } from "react-icons/fa";

export const userMenu = [
  {
    title: "داشبورد",
    icon: FiGrid,
    path: "/user",
    exact: true,
  },

  {
    title: "خودروهای من",
    icon: FaCar,
    children: [
      {
        title: "لیست خودروها",
        path: "/user/vehicles",
      },
      {
        title: "افزودن خودرو",
        path: "/user/vehicles/create",
      },
    ],
  },

  {
    title: "خدمات خودرو",
    icon: FiTool,
    children: [
      {
        title: "درخواست خدمات",
        path: "/user/services/create",
      },
      {
        title: "درخواست‌ های من",
        path: "/user/services",
      },
      {
        title: "سرویس‌های دوره‌ای",
        path: "/user/services/periodic",
      },
    ],
  },

  {
    title: "امداد خودرو",
    icon: FiLifeBuoy,
    children: [
      {
        title: "درخواست امداد",
        path: "/user/assistance/create",
      },
      {
        title: "پیگیری درخواست‌ها",
        path: "/user/assistance",
      },
    ],
  },

  {
    title: "مراکز خدماتی",
    icon: FiMapPin,
    path: "/user/service-centers",
  },

  {
    title: "سوابق و تاریخچه",
    icon: FiClock,
    children: [
      {
        title: "تاریخچه خدمات",
        path: "/user/history/services",
      },
      {
        title: "تاریخچه امداد",
        path: "/user/history/assistance",
      },
    ],
  },

  {
    title: "مالی و پرداخت‌ ها",
    icon: FiCreditCard,
    children: [
      {
        title: "تراکنش‌ های من",
        path: "/user/payments",
      },
      {
        title: "فاکتورهای من",
        path: "/user/invoices",
        icon: FiFileText,
      },
    ],
  },

  {
    title: "اعلان‌ها",
    icon: FiBell,
    path: "/user/notifications",
  },

  {
    title: "پروفایل کاربری",
    icon: FiUser,
    path: "/user/profile",
  },

  {
    title: "تنظیمات",
    icon: FiSettings,
    path: "/user/settings",
  },
];
