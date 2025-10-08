import { Bell, User2, X } from "lucide-react";
import Image from "next/image";
import React from "react";
import { cookies } from "next/headers";

const Header = () => {
  const cookieStore = cookies();
    const verified = cookieStore.get("verified")?.value === "false";
  const fullname = cookieStore.get("full_name")?.value || "";
  const balance = cookieStore.get("availableBalance")?.value || "0";

  return (
    <div className="container">
      <div className="py-4">
        <div className="flex justify-between items-center">
          <div>
            <Image src="/login/logo.png" alt="Logo" width={170} height={40} />
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition">
              <Bell className="w-5 h-5 text-blue-600 opacity-50" />
            </button>

            <div className="flex flex-col text-center">
              <div className="font-medium text-sm text-gray-700">
                {fullname}
              </div>
              <div className="font-medium text-sm text-red-500">
                Rs. {balance}
              </div>
            </div>

            <div className="relative">
              <button className="p-2 border-2 border-black rounded-full hover:bg-gray-100 transition cursor-pointer">
                <User2 className="w-6 h-6 text-black" />
              </button>
              {verified && (
                <div className="absolute -bottom-1 -right-1">
                  <X
                    className="w-5 h-5 bg-red-500 text-white rounded-full p-0.5"
                    strokeWidth={2.5}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
