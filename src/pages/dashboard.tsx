"use client";

import { useState } from "react";
import { Sidebar } from "@/components/Dashboard/Sidebar";
import Navbar from "@/components/Dashboard/Navbar";
import StatsSelection from "@/components/Dashboard/StatsSelection";
import Charts from "@/components/Dashboard/Charts";
import RecentOrders from "@/components/Dashboard/RecentOrders";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 overflow-hidden">

      {/* ✅ Sidebar (No extra wrapper needed) */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main Content */}
      <div className="flex flex-col flex-1 h-full">

        {/* Navbar */}
        <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">

          <StatsSelection />

          <div className="w-full h-[280px] sm:h-[380px] lg:h-[450px]">
            <Charts />
          </div>

          <div className="w-full overflow-x-auto">
            <RecentOrders />
          </div>

        </main>
      </div>
    </div>
  );
}