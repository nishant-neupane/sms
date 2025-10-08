"use client";
import React, { useCallback } from "react";
import { ChevronDown } from "lucide-react";

const MenuItem = ({
  item,
  index,
  isSidebarExpanded,
  isMobileSidebarOpen,
  expandedMenus,
  toggleSubmenu,
  onClick,
}) => {
  const handleClick = useCallback(() => {
    if (item.hasSubmenu) toggleSubmenu(index);
    onClick && onClick();
  }, [item.hasSubmenu, toggleSubmenu, index, onClick]);

  return (
    <div>
      <button
        onClick={handleClick}
        className={`w-full flex items-center gap-3 px-4 py-3 transition-colors cursor-pointer ${
          item.active
            ? "bg-blue-50 text-blue-600 border-r-4 border-blue-600"
            : "text-gray-600 hover:bg-gray-50"
        }`}
      >
        <item.icon className="w-5 h-5 flex-shrink-0" />
        {(isSidebarExpanded || isMobileSidebarOpen) && (
          <>
            <span className="text-sm flex-1 text-left">{item.label}</span>
            {item.hasSubmenu && (
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  expandedMenus[index] ? "rotate-180" : ""
                }`}
              />
            )}
          </>
        )}
      </button>

      {item.hasSubmenu &&
        expandedMenus[index] &&
        (isSidebarExpanded || isMobileSidebarOpen) && (
          <div className="bg-gray-50 py-2">
            <div
              className="px-4 py-2 pl-12 text-sm text-gray-600 hover:bg-gray-100 cursor-pointer"
              onClick={onClick}
            >
              Submenu 1
            </div>
            <div
              className="px-4 py-2 pl-12 text-sm text-gray-600 hover:bg-gray-100 cursor-pointer"
              onClick={onClick}
            >
              Submenu 2
            </div>
          </div>
        )}
    </div>
  );
};

export default React.memo(MenuItem);
