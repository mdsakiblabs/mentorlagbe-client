"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import DashboardSidebar from "./DashboardSidebar";
import DashboardTopbar from "./DashboardTopbar";

export default function DashboardLayout({ children, role }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#F7F8F4]">
      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block shrink-0">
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

            <div className="relative w-[280px] max-w-[85vw] h-full shadow-2xl">
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close sidebar"
                className="absolute top-5 -right-12 w-9 h-9 rounded-lg bg-white text-[#10182B] flex items-center justify-center"
              >
                <X size={20} />
              </button>

              <DashboardSidebar role={role} />
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          <DashboardTopbar
            key={pathname}
            role={role}
            onMenuClick={() => setSidebarOpen(true)}
          />

          <main className="w-full max-w-[1600px] mx-auto p-5 sm:p-7 lg:p-9">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
