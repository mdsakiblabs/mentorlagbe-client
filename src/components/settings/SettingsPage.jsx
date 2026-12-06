"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import toast from "react-hot-toast";
import {
  LockKeyhole,
  Eye,
  EyeOff,
  ShieldCheck,
  UserRound,
  Mail,
  Moon,
  LogOut,
  Loader2,
  Save,
  UserCog,
} from "lucide-react";

const validRoles = ["student", "tutor", "admin"];

export default function SettingsPage() {
  const router = useRouter();
  const params = useParams();
  const role = params.role;

  const { data: session, isPending } = authClient.useSession();

  const [loading, setLoading] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace("/login");
    }
  }, [isPending, session, router]);

  useEffect(() => {
    if (!validRoles.includes(role)) {
      return;
    }

    const savedPreference =
      localStorage.getItem("mentorlagbe-reduce-motion") === "true";

    setReduceMotion(savedPreference);
    document.documentElement.dataset.reducedMotion = String(savedPreference);
  }, [role]);

  const handleMotionChange = (checked) => {
    setReduceMotion(checked);

    localStorage.setItem("mentorlagbe-reduce-motion", String(checked));

    document.documentElement.dataset.reducedMotion = String(checked);

    toast.success(
      checked ? "Reduced motion enabled." : "Reduced motion disabled.",
    );
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    const { currentPassword, newPassword, confirmPassword } = passwordData;

    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("Please fill in all password fields.");
      return;
    }

    if (newPassword.length < 8) {
      toast.error("New password must be at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match.");
      return;
    }

    if (currentPassword === newPassword) {
      toast.error("New password must be different.");
      return;
    }

    try {
      setLoading(true);

      const { error } = await authClient.changePassword({
        currentPassword,
        newPassword,
        revokeOtherSessions: true,
      });

      if (error) {
        throw new Error(error.message || "Failed to change password.");
      }

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      toast.success("Password changed successfully.");
    } catch (error) {
      toast.error(error.message || "Password change failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      const { error } = await authClient.signOut();

      if (error) {
        throw new Error(error.message || "Sign out failed.");
      }

      router.replace("/login");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Sign out failed.");
      setLoggingOut(false);
    }
  };

  if (isPending || !session?.user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-[#A3E635]" size={32} />
      </div>
    );
  }

  if (!validRoles.includes(role)) {
    return null;
  }

  return (
    <DashboardLayout role={role}>
      <div className="max-w-5xl mx-auto space-y-7">
        {/* Header */}
        <div>
          <p className="text-sm font-semibold text-[#84A72C] mb-2">
            PREFERENCES & SECURITY
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#10182B]">
            Settings
          </h1>
          <p className="text-sm text-slate-500 mt-2">
            Manage your account security and application preferences.
          </p>
        </div>

        {/* Account Information */}
        <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-7">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <UserRound size={21} />
            </div>
            <div>
              <h2 className="font-bold text-[#10182B]">Account Information</h2>
              <p className="text-xs text-slate-500">
                Your current account details.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50">
              <Mail className="text-slate-400" size={20} />
              <div className="min-w-0">
                <p className="text-xs text-slate-400">Email Address</p>
                <p className="text-sm font-semibold text-slate-700 break-all">
                  {session.user.email}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50">
              <ShieldCheck className="text-slate-400" size={20} />
              <div>
                <p className="text-xs text-slate-400">Account Role</p>
                <p className="text-sm font-semibold text-slate-700 capitalize">
                  {role}
                </p>
              </div>
            </div>
          </div>

          <Link
            href="/profile"
            className="inline-flex items-center gap-2 mt-5 text-sm font-bold text-[#719B25] hover:text-[#10182B]"
          >
            <UserCog size={17} />
            Manage Profile
          </Link>
        </section>

        {/* Password */}
        <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-7">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <LockKeyhole size={21} />
            </div>
            <div>
              <h2 className="font-bold text-[#10182B]">Change Password</h2>
              <p className="text-xs text-slate-500">
                Keep your account secure with a strong password.
              </p>
            </div>
          </div>

          <form onSubmit={handlePasswordChange} className="space-y-5 max-w-2xl">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Current Password
              </label>
              <div className="relative">
                <input
                  type={showCurrent ? "text" : "password"}
                  value={passwordData.currentPassword}
                  onChange={(e) =>
                    setPasswordData((prev) => ({
                      ...prev,
                      currentPassword: e.target.value,
                    }))
                  }
                  autoComplete="current-password"
                  className="w-full px-4 pr-12 py-3 rounded-xl border border-slate-200 outline-none focus:border-[#A3E635] focus:ring-2 focus:ring-[#A3E635]/20 text-sm"
                  placeholder="Enter current password"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent(!showCurrent)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-label="Toggle current password visibility"
                >
                  {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showNew ? "text" : "password"}
                  value={passwordData.newPassword}
                  onChange={(e) =>
                    setPasswordData((prev) => ({
                      ...prev,
                      newPassword: e.target.value,
                    }))
                  }
                  autoComplete="new-password"
                  minLength={8}
                  className="w-full px-4 pr-12 py-3 rounded-xl border border-slate-200 outline-none focus:border-[#A3E635] focus:ring-2 focus:ring-[#A3E635]/20 text-sm"
                  placeholder="Enter new password"
                />
                <button
                  type="button"
                  onClick={() => setShowNew(!showNew)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-label="Toggle new password visibility"
                >
                  {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <p className="text-xs text-slate-400 mt-2">
                Use at least 8 characters.
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Confirm New Password
              </label>
              <input
                type="password"
                value={passwordData.confirmPassword}
                onChange={(e) =>
                  setPasswordData((prev) => ({
                    ...prev,
                    confirmPassword: e.target.value,
                  }))
                }
                autoComplete="new-password"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-[#A3E635] focus:ring-2 focus:ring-[#A3E635]/20 text-sm"
                placeholder="Confirm new password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#A3E635] text-[#10182B] text-sm font-bold hover:bg-[#b4ef55] disabled:opacity-60"
            >
              {loading ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <Save size={17} />
              )}
              {loading ? "Updating..." : "Update Password"}
            </button>
          </form>

          <p className="text-xs text-slate-400 mt-5">
            Other active sessions will be revoked after changing your password.
          </p>
        </section>

        {/* Appearance */}
        <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-7">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Moon size={21} />
            </div>
            <div>
              <h2 className="font-bold text-[#10182B]">Appearance</h2>
              <p className="text-xs text-slate-500">
                Adjust motion effects across the application.
              </p>
            </div>
          </div>

          <label className="flex items-center justify-between gap-4 cursor-pointer">
            <div>
              <p className="text-sm font-semibold text-slate-700">
                Reduce Motion
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Minimize animations and transitions.
              </p>
            </div>

            <input
              type="checkbox"
              checked={reduceMotion}
              onChange={(e) => handleMotionChange(e.target.checked)}
              className="sr-only peer"
            />

            <span className="relative w-12 h-6 rounded-full bg-slate-200 peer-checked:bg-[#A3E635] transition-colors after:absolute after:top-1 after:left-1 after:w-4 after:h-4 after:bg-white after:rounded-full after:transition-transform peer-checked:after:translate-x-6" />
          </label>
        </section>

        {/* Security */}
        <section className="bg-white rounded-2xl border border-red-100 shadow-sm p-5 sm:p-7">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
              <LogOut size={21} />
            </div>
            <div>
              <h2 className="font-bold text-[#10182B]">Sign Out</h2>
              <p className="text-xs text-slate-500">
                Sign out from your current device.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-red-50 text-red-600 text-sm font-bold hover:bg-red-100 disabled:opacity-60"
          >
            {loggingOut ? (
              <Loader2 size={17} className="animate-spin" />
            ) : (
              <LogOut size={17} />
            )}
            {loggingOut ? "Signing out..." : "Sign Out"}
          </button>
        </section>
      </div>
    </DashboardLayout>
  );
}
