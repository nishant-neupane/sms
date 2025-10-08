"use client";
import React, { useState, useCallback, useMemo } from "react";
import Sidebar from "./Sidebar";
import StatCard from "./StatCard";
import Messsage from "../(message)/Message";
import {
  User,
  Users,
  MessageSquare,
  Tag,
  CreditCard,
  LayoutDashboard,
  Phone,
  Layers,
  FileText,
  Code,
  TrendingUp,
  Mail,
} from "lucide-react";
import DailyReportChart from "./DailyReportChart";
import MonthlyReportChart from "./MonthlyReportChart";
import Message from "../(message)/Message";

const Dashboard = () => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState({});
  const [activeMenu, setActiveMenu] = useState("Dashboard"); // Track current menu

  const dailyData = useMemo(
    () => [
      { date: "Sep-29", smsCount: 0, smsLength: 0 },
      { date: "Sep-30", smsCount: 0, smsLength: 0 },
      { date: "Oct-01", smsCount: 0, smsLength: 0 },
      { date: "Oct-02", smsCount: 0, smsLength: 0 },
      { date: "Oct-03", smsCount: 0, smsLength: 0 },
      { date: "Oct-04", smsCount: 0, smsLength: 0 },
      { date: "Oct-05", smsCount: 0, smsLength: 0 },
      { date: "Oct-06", smsCount: 0, smsLength: 0 },
      { date: "Oct-07", smsCount: 0, smsLength: 0 },
    ],
    []
  );

  const monthlyData = useMemo(
    () => [
      { month: "Nov", value: 0 },
      { month: "Dec", value: 0 },
      { month: "Jan", value: 0 },
      { month: "Feb", value: 0 },
      { month: "Mar", value: 0 },
      { month: "Apr", value: 0 },
      { month: "May", value: 0 },
      { month: "Jun", value: 0 },
      { month: "Jul", value: 0 },
      { month: "Aug", value: 0 },
      { month: "Sep", value: 0 },
      { month: "Oct", value: 0 },
    ],
    []
  );

  const stats = useMemo(
    () => [
      {
        icon: User,
        count: 0,
        label: "Available Balance",
        bgColor: "bg-[#DBEAFE]",
        iconColor: "text-[#2563EB]",
        countColor: "text-[#2563EB]",
      },
      {
        icon: User,
        count: 0,
        label: "Individual Contacts",
        bgColor: "bg-[#DCFCE7]",
        iconColor: "text-[#16A34A]",
        countColor: "text-[#16A34A]",
      },
      {
        icon: Users,
        count: 0,
        label: "Group Contacts",
        bgColor: "bg-[#EDE9FE]",
        iconColor: "text-[#7C3AED]",
        countColor: "text-[#7C3AED]",
      },
      {
        icon: MessageSquare,
        count: 0,
        label: "Yesterday's SMS",
        bgColor: "bg-[#FFEDD5]",
        iconColor: "text-[#D97706]",
        countColor: "text-[#D97706]",
      },
      {
        icon: Tag,
        count: 0,
        label: "SMS Length",
        bgColor: "bg-[#EDE9FE]",
        iconColor: "text-[#7C3AED]",
        countColor: "text-[#7C3AED]",
      },
      {
        icon: CreditCard,
        count: 0,
        label: "Total Transaction",
        bgColor: "bg-[#CCFBF1]",
        iconColor: "text-[#0D9488]",
        countColor: "text-[#0D9488]",
      },
    ],
    []
  );

  const menuItems = useMemo(
    () => [
      { icon: LayoutDashboard, label: "Dashboard", active: true },
      { icon: Mail, label: "Messages" },
      { icon: Phone, label: "Individual Contacts" },
      { icon: Layers, label: "SMS Batch" },
      { icon: FileText, label: "SMS Files" },
      {
        icon: FileText,
        label: "SMS Report",
        hasSubmenu: true,
        submenu: ["Daily Report", "Monthly Report"],
      },
      {
        icon: Code,
        label: "API Integration",
        hasSubmenu: true,
        submenu: ["API Logs", "API Settings"],
      },
      { icon: TrendingUp, label: "Transaction Report" },
    ],
    []
  );

  const toggleSubmenu = useCallback((index) => {
    setExpandedMenus((prev) => ({ ...prev, [index]: !prev[index] }));
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (!isMobileSidebarOpen) setIsSidebarExpanded(true);
  }, [isMobileSidebarOpen]);

  const handleMouseLeave = useCallback(() => {
    if (!isMobileSidebarOpen) setIsSidebarExpanded(false);
  }, [isMobileSidebarOpen]);

  const handleMenuClick = (label) => {
    setActiveMenu(label); // set the clicked menu as active
  };

  return (
    <div className="flex h-screen bg-[#F9FAFB] overflow-hidden">
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-[#00000080] z-40 lg:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}
      <Sidebar
        isSidebarExpanded={isSidebarExpanded}
        isMobileSidebarOpen={isMobileSidebarOpen}
        menuItems={menuItems}
        expandedMenus={expandedMenus}
        toggleSubmenu={toggleSubmenu}
        handleMouseEnter={handleMouseEnter}
        handleMouseLeave={handleMouseLeave}
        onMenuClick={handleMenuClick}
        activeMenu={activeMenu}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {activeMenu === "Dashboard" && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 lg:gap-6 mb-4 lg:mb-6">
                {stats.map((stat, i) => (
                  <StatCard key={i} stat={stat} />
                ))}
              </div>
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-6">
                <DailyReportChart dailyData={dailyData} />
                <MonthlyReportChart monthlyData={monthlyData} />
              </div>
            </>
          )}
          {activeMenu === "Messages" && <Message />}
          {activeMenu === "Individual Contacts" && (
            <div>Individual Contacts Content</div>
          )}
          {activeMenu === "SMS Batch" && <div>SMS Batch Content</div>}
          {activeMenu === "SMS Files" && <div>SMS Files Content</div>}
          {activeMenu === "SMS Report" && <div>SMS Report Content</div>}
          {activeMenu === "API Integration" && (
            <div>API Integration Content</div>
          )}
          {activeMenu === "Transaction Report" && (
            <div>Transaction Report Content</div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
