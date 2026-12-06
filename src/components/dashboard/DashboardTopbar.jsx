"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, ChevronDown, LogOut, Home } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const pageTitles = {
  "/student/dashboard": "Student Overview",
  "/tutor/dashboard": "Tutor Overview",
  "/admin/dashboard": "Admin Overview",
};

export default function DashboardTopbar({ role = "student", onMenuClick }) {
  const router = useRouter();
  const pathname = usePathname();

  const { data: session } = authClient.useSession();

  const [profileOpen, setProfileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const title = pageTitles[pathname] || "Dashboard";
  const userName = session?.user?.name || role;
  const userImage = session?.user?.image;
  const userInitial = userName.charAt(0).toUpperCase();

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      const { error } = await authClient.signOut();

      if (error) {
        throw new Error(error.message || "Logout failed.");
      }

      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
      setLoggingOut(false);
    }
  };

  return (
    <header className="h-[82px] bg-white border-b border-gray-100 px-5 sm:px-8 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-[#10182B]"
          aria-label="Open navigation"
        >
          <span className="text-xl">☰</span>
        </button>

        <div>
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-1">
            <span>Workspace</span>
            <span>/</span>
            <span className="capitalize">{role}</span>
          </div>

          <h1 className="text-lg sm:text-xl font-bold text-[#10182B]">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <button
          type="button"
          aria-label="Notifications"
          className="relative w-10 h-10 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-[#10182B] transition"
        >
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-[#C7F36B] rounded-full border-2 border-white" />
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => setProfileOpen((prev) => !prev)}
            className="flex items-center gap-2 sm:gap-3 rounded-xl hover:bg-gray-50 p-1.5 transition"
          >
            <div className="w-10 h-10 rounded-xl bg-[#10182B] overflow-hidden flex items-center justify-center text-[#C7F36B] font-bold text-lg">
              {userImage ? (
                <img
                  src={userImage}
                  alt={userName}
                  className="w-full h-full object-cover"
                />
              ) : (
                userInitial
              )}
            </div>

            <div className="hidden sm:block text-left">
              <p className="text-sm font-bold text-[#10182B]">{userName}</p>
              <p className="text-xs text-gray-400 capitalize">{role} account</p>
            </div>

            <ChevronDown
              size={16}
              className={`text-gray-400 transition-transform ${
                profileOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-14 w-56 bg-white border border-gray-100 rounded-xl shadow-xl shadow-[#10182B]/10 p-2">
              <div className="px-3 py-2 border-b border-gray-100 mb-1">
                <p className="text-xs text-gray-400">Signed in as</p>
                <p className="text-sm font-semibold text-[#10182B]">
                  {userName}
                </p>
              </div>

              <Link
                href="/"
                onClick={() => setProfileOpen(false)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[#10182B] hover:bg-gray-50 transition"
              >
                <Home size={17} />
                Back to Homepage
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-600 hover:bg-red-50 transition disabled:opacity-50"
              >
                <LogOut size={17} />
                {loggingOut ? "Signing out..." : "Sign out"}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
