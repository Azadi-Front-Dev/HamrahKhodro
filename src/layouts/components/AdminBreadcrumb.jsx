
import { Link, useLocation } from "react-router-dom";
import { FiChevronLeft, FiHome } from "react-icons/fi";
import { adminMenu } from "../../config/adminMenu";

const AdminBreadcrumb = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  const findMenuItem = (items, path) => {
    for (const item of items) {
      if (item.path === path) return item;

      if (item.children) {
        const child = findMenuItem(item.children, path);
        if (child) return child;
      }
    }

    return null;
  };

  const currentItem = findMenuItem(adminMenu, currentPath);

  const segments = currentPath
    .split("/")
    .filter(Boolean);

  const breadcrumbs = segments.map((segment, index) => {
    const path = `/${segments.slice(0, index + 1).join("/")}`;
    const item = findMenuItem(adminMenu, path);

    return {
      title: item?.title || segment,
      path,
    };
  });

  return (
    <nav
      aria-label="مسیر صفحه"
      className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-500"
    >
      <Link
        to="/admin"
        className="flex items-center gap-1.5 transition hover:text-blue-600"
      >
        <FiHome size={15} />
        <span>داشبورد</span>
      </Link>

      {breadcrumbs
        .filter((item) => item.path !== "/admin")
        .map((item, index, array) => (
          <div key={item.path} className="flex items-center gap-2">
            <FiChevronLeft size={14} className="text-slate-400" />

            {index === array.length - 1 ? (
              <span className="font-semibold text-slate-800">
                {item.title}
              </span>
            ) : (
              <Link
                to={item.path}
                className="transition hover:text-blue-600"
              >
                {item.title}
              </Link>
            )}
          </div>
        ))}
    </nav>
  );
};

export default AdminBreadcrumb;
