
import {
  FiGrid,
  FiUsers,
  FiTool,
  FiLifeBuoy,
  FiMapPin,
  FiCreditCard,
  FiFileText,
  FiBell,
  FiBarChart2,
  FiSettings,
  FiShield,
} from "react-icons/fi";
import { FaCar } from "react-icons/fa";

export const adminMenu = [
  {
    title: "داشبورد",
    icon: FiGrid,
    path: "/admin",
    exact: true,
  },

  {
    title: "مدیریت کاربران",
    icon: FiUsers,
    children: [
      {
        title: "لیست کاربران",
        path: "/admin/users",
      },
      {
        title: "افزودن کاربر",
        path: "/admin/users/create",
      },
    ],
  },

  {
    title: "مدیریت خودروها",
    icon: FaCar,
    children: [
      {
        title: "لیست خودروها",
        path: "/admin/vehicles",
      },
      {
        title: "برندها و مدل‌ها",
        path: "/admin/vehicles/brands",
      },
    ],
  },

  {
    title: "خدمات خودرو",
    icon: FiTool,
    children: [
      {
        title: "درخواست‌ های خدمات",
        path: "/admin/maintenance",
      },
      {
        title: "سرویس‌ های دوره‌ای",
        path: "/admin/maintenance/periodic",
      },
    ],
  },

  {
    title: "امداد خودرو",
    icon: FiLifeBuoy,
    children: [
      {
        title: "درخواست‌ های امداد",
        path: "/admin/assistance",
      },
      {
        title: "امداد گران",
        path: "/admin/assistance/operators",
      },
    ],
  },

  {
    title: "مراکز خدماتی",
    icon: FiMapPin,
    path: "/admin/service-centers",
  },

  {
    title: "مدیریت مالی",
    icon: FiCreditCard,
    children: [
      {
        title: "تراکنش‌ ها",
        path: "/admin/payments",
      },
      {
        title: "فاکتور ها",
        path: "/admin/invoices",
        icon: FiFileText,
      },
    ],
  },

  {
    title: "اعلان‌ ها",
    icon: FiBell,
    path: "/admin/notifications",
  },

  {
    title: "گزارش‌ ها",
    icon: FiBarChart2,
    path: "/admin/reports",
  },

  {
    title: "نقش‌ ها و دسترسی‌ ها",
    icon: FiShield,
    path: "/admin/roles",
  },

  {
    title: "تنظیمات",
    icon: FiSettings,
    path: "/admin/settings",
  },
];
