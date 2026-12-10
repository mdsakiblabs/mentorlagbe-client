"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    const handleCallback = async () => {
      try {
        const { data, error } = await authClient.getSession();

        if (error || !data?.user) {
          router.replace("/login");
          return;
        }

        const dashboardRoutes = {
          admin: "/admin/dashboard",
          tutor: "/tutor/dashboard",
          student: "/student/dashboard",
        };

        const destination = dashboardRoutes[data.user.role];

        router.replace(destination || "/login");
        router.refresh();
      } catch {
        router.replace("/login");
      }
    };

    handleCallback();
  }, [router]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#F7F8F4]">
      <div className="text-center">
        <div className="w-10 h-10 border-4 border-[#C7F36B] border-t-[#10182B] rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[#10182B] font-semibold">
          Completing your sign in...
        </p>
      </div>
    </main>
  );
}
