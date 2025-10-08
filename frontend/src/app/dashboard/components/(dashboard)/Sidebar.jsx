"use client";
import React from "react";
import MenuItem from "./MenuItem";

const Sidebar = ({
  isSidebarExpanded,
  isMobileSidebarOpen,
  menuItems,
  expandedMenus,
  toggleSubmenu,
  handleMouseEnter,
  handleMouseLeave,
  onMenuClick,
  activeMenu,
}) => (
  <aside
    className={`fixed lg:static inset-y-0 left-0 z-50 bg-white shadow-lg transition-all duration-300 ease-in-out ${
      isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
    } ${isSidebarExpanded ? "w-64" : "w-20"}`}
    onMouseEnter={handleMouseEnter}
    onMouseLeave={handleMouseLeave}
  >
    <div className="flex flex-col h-full">
      <nav className="flex-1 overflow-y-auto py-4">
        {menuItems.map((item, index) => (
          <MenuItem
            key={index}
            item={{ ...item, active: activeMenu === item.label }}
            index={index}
            isSidebarExpanded={isSidebarExpanded}
            isMobileSidebarOpen={isMobileSidebarOpen}
            expandedMenus={expandedMenus}
            toggleSubmenu={toggleSubmenu}
            onClick={() => onMenuClick(item.label)}
          />
        ))}
      </nav>
    </div>
  </aside>
);

export default Sidebar;
