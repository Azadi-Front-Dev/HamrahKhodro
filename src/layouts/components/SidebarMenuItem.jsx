import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { FiChevronDown, FiChevronLeft } from "react-icons/fi";

const SidebarMenuItem = ({ item, collapsed, onNavigate }) => {
  const location = useLocation();

  const hasChildren = Boolean(item.children?.length);

  const isChildActive =
    hasChildren &&
    item.children.some((child) => location.pathname === child.path);

  const isActive = item.exact
    ? location.pathname === item.path
    : item.path === location.pathname;

  const [open, setOpen] = useState(isChildActive);

  useEffect(() => {
    if (isChildActive) {
      setOpen(true);
    }
  }, [isChildActive]);

  const Icon = item.icon;

  if (collapsed) {
    return (
      <div className="relative group">
        {item.path ? (
          <NavLink
            to={item.path}
            end={item.exact}
            onClick={onNavigate}
            title={item.title}
            className={({ isActive }) => `
              flex items-center justify-center
              h-11 w-11 mx-auto rounded-xl
              transition-colors
              ${
                isActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-500 hover:bg-slate-100 hover:text-blue-700"
              }
            `}
          >
            <Icon size={20} />
          </NavLink>
        ) : (
          <button
            type="button"
            title={item.title}
            onClick={() => setOpen(!open)}
            className="flex items-center justify-center h-11 w-11 mx-auto rounded-xl text-slate-500 hover:bg-slate-100"
          >
            <Icon size={20} />
          </button>
        )}

        {/* Tooltip */}
        <div className="absolute right-full top-1/2 -translate-y-1/2 mr-3 z-50 hidden group-hover:block whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-xs text-white shadow-lg">
          {item.title}
        </div>

        {/* Collapsed Submenu */}
        {hasChildren && open && (
          <div className="absolute right-full top-0 mr-3 z-50 w-48 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
            {item.children.map((child) => (
              <NavLink
                key={child.path}
                to={child.path}
                onClick={onNavigate}
                className={({ isActive }) => `
                  block rounded-lg px-3 py-2.5 text-sm
                  ${
                    isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-50"
                  }
                `}
              >
                {child.title}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {hasChildren ? (
        <>
          {/* Parent Menu */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className={`
              flex w-full items-center justify-between
              rounded-xl px-3 py-3
              text-sm font-medium transition-colors
              ${
                isChildActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-blue-700"
              }
            `}
          >
            <span className="flex items-center gap-3">
              <Icon size={19} />
              <span>{item.title}</span>
            </span>

            {open ? <FiChevronDown size={16} /> : <FiChevronLeft size={16} />}
          </button>

          {/* Submenu */}
          {open && (
            <div className="mr-5 space-y-1 border-r border-slate-200 pr-3">
              {item.children.map((child) => (
                <NavLink
                  key={child.path}
                  to={child.path}
                  onClick={onNavigate}
                  className={({ isActive }) => `
                    block rounded-lg px-3 py-2.5 text-xs
                    transition-colors
                    ${
                      isActive
                        ? "bg-blue-50 font-semibold text-blue-700"
                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                    }
                  `}
                >
                  {child.title}
                </NavLink>
              ))}
            </div>
          )}
        </>
      ) : (
        /* Single Menu Item */
        <NavLink
          to={item.path}
          end={item.exact}
          onClick={onNavigate}
          className={({ isActive }) => `
            flex items-center gap-3 rounded-xl px-3 py-3
            text-sm font-medium transition-colors
            ${
              isActive
                ? "bg-blue-50 text-blue-700"
                : "text-slate-600 hover:bg-slate-50 hover:text-blue-700"
            }
          `}
        >
          <Icon size={19} />
          <span>{item.title}</span>
        </NavLink>
      )}
    </div>
  );
};

export default SidebarMenuItem;
