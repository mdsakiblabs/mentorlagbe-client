"use client";

import { useState } from "react";
import { X } from "lucide-react";
import DashboardSidebar from "./DashboardSidebar";
import DashboardTopbar from "./DashboardTopbar";

export default function DashboardLayout({ children, role }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F8F4]">
      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        <div className="hidden shrink-0 lg:block">
          <DashboardSidebar role={role} />
        </div>

        {/* Mobile Sidebar */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              type="button"
              aria-label="Close navigation"
              onClick={() => setSidebarOpen(false)}
              className="absolute inset-0 bg-[#10182B]/50 backdrop-blur-sm"
            />

            <div className="relative h-full w-[280px] max-w-[85vw] shadow-2xl">
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close sidebar"
                className="absolute -right-12 top-5 flex size-9 items-center justify-center rounded-lg bg-white text-[#10182B]"
              >
                <X size={20} />
              </button>

              <DashboardSidebar role={role} />
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="min-w-0 flex-1">
          <DashboardTopbar
            role={role}
            onMenuClick={() => setSidebarOpen(true)}
          />

          <main className="mx-auto w-full max-w-[1600px] p-5 sm:p-7 lg:p-9">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
