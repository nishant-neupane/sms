import React from "react";
import Header from "@/components/resuable/Header";
import { cookies } from "next/headers"; // Server-side cookies
import Dashboard from "./components/(dashboard)/Dashboard";

const Page = () => {
  // Read cookies on the server
  const cookieStore = cookies();
  const serverCookies = {
    verified: cookieStore.get("verified")?.value,
    full_name: cookieStore.get("full_name")?.value,
    availableBalance: cookieStore.get("availableBalance")?.value,
  };

  return (
    <div>
      {/* Pass server-side cookies to client Header */}
      <Header serverCookies={serverCookies} />
      <Dashboard />
    </div>
  );
};

export default Page;
