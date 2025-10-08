"use client";

import { Bell, User2, X, Menu } from "lucide-react";
import Image from "next/image";
import NotificationClient from "./NotificationClient";
import { useState, useEffect } from "react";

const mockNotifications = [
  {
    id: 1,
    title: "Welcome Bonus",
    message: "You received a welcome bonus of Rs. 500",
    time: "2 hours ago",
    read: false,
  },
  {
    id: 2,
    title: "Transaction Successful",
    message: "Your deposit of Rs. 1000 was successful",
    time: "1 day ago",
    read: true,
  },
  {
    id: 3,
    title: "Security Alert",
    message: "New login from unknown device",
    time: "2 days ago",
    read: false,
  },
];

const Header = ({ serverCookies }) => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [verified, setVerified] = useState(false);
  const [fullname, setFullname] = useState("");
  const [balance, setBalance] = useState("0");

  useEffect(() => {
    setVerified(serverCookies?.verified === "true");
    setFullname(serverCookies?.full_name || "");
    setBalance(serverCookies?.availableBalance || "0");
  }, [serverCookies]);

  return (
    <div className="container mx-auto px-4">
      <div className="py-4 flex justify-between items-center">
        <div>
          <Image
            src="/login/logo.png"
            alt="Logo"
            width={170}
            height={40}
            className="transition-transform hover:scale-105"
          />
        </div>

        <div className="hidden md:flex items-center gap-6">
          <NotificationClient initialNotifications={mockNotifications} />

          <div className="flex flex-col text-center">
            <div className="font-semibold text-sm text-gray-800 tracking-wide truncate max-w-[120px]">
              {fullname}
            </div>
            <div className="font-bold text-sm text-red-600 tracking-wide">
              Rs. {parseInt(balance).toLocaleString()}
            </div>
          </div>

          <div className="relative">
            <button className="p-3 border-2 border-gray-800 rounded-full hover:bg-gray-50 transition-all duration-300 hover:shadow-md group">
              <User2 className="w-5 h-5 text-gray-800 transition-transform group-hover:scale-110" />
            </button>
            {!verified && (
              <div className="absolute -bottom-1 -right-1 animate-bounce">
                <X
                  className="w-5 h-5 bg-red-500 text-white rounded-full p-0.5 shadow-lg"
                  strokeWidth={2.5}
                />
              </div>
            )}
          </div>
        </div>

        <div className="md:hidden flex items-center gap-3">
          <NotificationClient initialNotifications={mockNotifications} />
          <button
            className="p-2 border rounded-md hover:bg-gray-100 transition"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            <Menu className="w-6 h-6 text-gray-800" />
          </button>
        </div>
      </div>

      {mobileMenu && (
        <div className="md:hidden bg-white shadow-lg rounded-xl p-4 flex flex-col gap-4 absolute right-4 top-20 w-[90%] max-w-xs z-50">
          <div className="flex flex-col text-center">
            <div className="font-semibold text-xl text-gray-800">
              {fullname}
            </div>
            <div className="font-bold text-red-600">
              Rs. {parseInt(balance).toLocaleString()}
            </div>
          </div>
          <button className="p-3 border-2 border-gray-800 rounded-full flex justify-center items-center hover:bg-gray-50 transition-all duration-300">
            <User2 className="w-5 h-5 text-gray-800" />
          </button>
          {!verified && (
            <div className="flex justify-center">
              <X className="w-5 h-5 bg-red-500 text-white rounded-full p-0.5 shadow-lg animate-bounce" />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Header;
