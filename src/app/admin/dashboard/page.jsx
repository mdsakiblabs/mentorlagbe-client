"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import {
  Users,
  GraduationCap,
  Clock3,
  CircleCheck,
  Wallet,
  ArrowRight,
  RefreshCw,
  ShieldCheck,
  UserRound,
  BookOpen,
  CreditCard,
  Check,
  X,
  CalendarDays,
} from "lucide-react";
import toast from "react-hot-toast";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const statConfig = [
  {
    key: "totalUsers",
    label: "Total Users",
    note: "Registered accounts",
    icon: Users,
    iconStyle: "bg-blue-50 text-blue-600",
  },
  {
    key: "totalTutors",
    label: "Total Tutors",
    note: "Tutor accounts",
    icon: GraduationCap,
    iconStyle: "bg-purple-50 text-purple-600",
  },
  {
    key: "pendingTuitions",
    label: "Pending Tuitions",
    note: "Awaiting approval",
    icon: Clock3,
    iconStyle: "bg-amber-50 text-amber-600",
  },
  {
    key: "approvedTuitions",
    label: "Approved Tuitions",
    note: "Approved listings",
    icon: CircleCheck,
    iconStyle: "bg-emerald-50 text-emerald-600",
  },
];

function formatDate(date) {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "Date unavailable";

  return parsedDate.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatMoney(amount, currency = "usd") {
  const value = Number(amount || 0) / 100;

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: String(currency || "usd").toUpperCase(),
  }).format(value);
}

function getInitials(name = "") {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("") || "U"
  );
}

export default function AdminDashboard() {
  const { data: session, isPending } = authClient.useSession();

  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [pendingTuitions, setPendingTuitions] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyTuitionId, setBusyTuitionId] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const adminName = session?.user?.name?.split(" ")[0] || "Admin";

  const loadDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const tokenResponse = await authClient.token();
      const token = tokenResponse?.data?.token;

      if (tokenResponse?.error || !token) {
        throw new Error(
          "Unable to authenticate your request. Please sign in again.",
        );
      }

      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [statsResponse, usersResponse, tuitionsResponse, paymentsResponse] =
        await Promise.all([
          fetch(`${API_URL}/api/admin/stats`, {
            headers,
            credentials: "include",
          }),
          fetch(`${API_URL}/api/admin/users`, {
            headers,
            credentials: "include",
          }),
          fetch(`${API_URL}/api/admin/pending-tuitions`, {
            headers,
            credentials: "include",
          }),
          fetch(`${API_URL}/api/admin/payments`, {
            headers,
            credentials: "include",
          }),
        ]);

      const responses = [
        statsResponse,
        usersResponse,
        tuitionsResponse,
        paymentsResponse,
      ];

      const results = await Promise.all(
        responses.map(async (response) => {
          const result = await response.json();

          if (!response.ok || !result.success) {
            throw new Error(
              result.message || "Failed to load admin dashboard.",
            );
          }

          return result;
        }),
      );

      setStats(results[0].data || {});
      setUsers(results[1].data || []);
      setPendingTuitions(results[2].data || []);
      setPayments(results[3].data || []);
    } catch (err) {
      console.error("Admin dashboard error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isPending || !session?.user) return;

    loadDashboard();
  }, [isPending, session?.user, loadDashboard, refreshKey]);

  const handleTuitionReview = async (tuitionId, status) => {
    try {
      setBusyTuitionId(tuitionId);

      const tokenResponse = await authClient.token();
      const token = tokenResponse?.data?.token;

      if (tokenResponse?.error || !token) {
        throw new Error("Your session has expired. Please sign in again.");
      }

      const response = await fetch(
        `${API_URL}/api/admin/tuitions/${tuitionId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          credentials: "include",
          body: JSON.stringify({ status }),
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not update tuition status.");
      }

      toast.success(result.message || `Tuition ${status} successfully.`);
      await loadDashboard();
    } catch (err) {
      toast.error(err.message || "Something went wrong.");
    } finally {
      setBusyTuitionId("");
    }
  };

  const statItems = statConfig.map((item) => ({
    ...item,
    value: stats?.[item.key] ?? 0,
  }));

  const totalRevenue = stats?.totalRevenue ?? 0;
  const revenueCurrency = stats?.currency || "usd";
  const recentUsers = users.slice(0, 5);
  const recentPayments = payments.slice(0, 5);

  return (
    <DashboardLayout role="admin">
      <div className="space-y-8">
        {/* Welcome Section */}
        <section className="relative overflow-hidden rounded-[28px] bg-[#10182B] p-7 text-white sm:p-9 lg:p-10">
          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-[#C7F36B]/10 blur-3xl" />
          <div className="absolute bottom-0 right-24 h-40 w-40 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C7F36B]/20 bg-[#C7F36B]/10 px-3 py-1.5 text-xs font-semibold text-[#C7F36B]">
              <ShieldCheck size={14} />
              ADMIN WORKSPACE
            </div>

            <h1 className="mt-5 text-[#C7F36B] text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[42px]">
              Welcome back, {adminName}!
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-300 sm:text-base">
              Monitor platform activity, review tuition listings and keep the
              MentorLagbe community running smoothly.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/admin/tuitions"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C7F36B] px-5 py-3 text-sm font-bold !text-gray-900 transition hover:bg-[#b8e45b]"
              >
                Review Tuitions <ArrowRight size={17} />
              </Link>

              <Link
                href="/admin/users"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.07] px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.13]"
              >
                Manage Users
              </Link>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-8 right-10 hidden h-36 w-36 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] lg:flex">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#C7F36B]/10">
              <ShieldCheck
                size={48}
                className="text-[#C7F36B]"
                strokeWidth={1.4}
              />
            </div>
          </div>
        </section>

        {/* Error Message */}
        {error && (
          <div className="flex flex-col gap-4 rounded-2xl border border-red-100 bg-red-50 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-bold text-red-700">
                Couldn't load dashboard data
              </h3>
              <p className="mt-1 text-sm text-red-600">{error}</p>
            </div>

            <button
              type="button"
              onClick={() => setRefreshKey((value) => value + 1)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        )}

        {/* Statistics */}
        <section>
          <div className="mb-5">
            <h2 className="text-xl font-bold text-[#10182B]">
              Platform Overview
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              A snapshot of your platform activity
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {statItems.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.key}
                  className="rounded-2xl border border-gray-100 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#10182B]/5"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.iconStyle}`}
                    >
                      <Icon size={21} />
                    </div>
                    <ArrowRight size={17} className="text-gray-300" />
                  </div>

                  <p className="mt-5 text-sm font-medium text-gray-500">
                    {item.label}
                  </p>

                  <h3 className="mt-1 text-3xl font-extrabold tracking-tight text-[#10182B]">
                    {loading ? "..." : item.value.toLocaleString()}
                  </h3>

                  <p className="mt-2 text-xs text-gray-400">{item.note}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Pending Tuition Approvals */}
        <section className="grid gap-6 xl:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 xl:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#10182B]">
                  Pending Tuition Approvals
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Review new listings submitted by tutors
                </p>
              </div>

              <Link
                href="/admin/tuitions"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#718F2E] hover:text-[#10182B]"
              >
                View all <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mt-6 space-y-3">
              {loading ? (
                [1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="animate-pulse rounded-xl border border-gray-100 p-4"
                  >
                    <div className="h-4 w-2/3 rounded bg-gray-100" />
                    <div className="mt-3 h-3 w-1/3 rounded bg-gray-100" />
                  </div>
                ))
              ) : pendingTuitions.length ? (
                pendingTuitions.slice(0, 4).map((tuition) => (
                  <div
                    key={tuition._id}
                    className="rounded-xl border border-gray-100 p-4"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <h3 className="font-bold text-[#10182B]">
                          {tuition.title || "Untitled Tuition"}
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                          {tuition.subject || "Subject unavailable"} ·{" "}
                          {tuition.classLevel || "Level not specified"}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-500">
                          <span className="inline-flex items-center gap-1">
                            <UserRound size={13} />
                            {tuition.tutorName || tuition.tutorEmail || "Tutor"}
                          </span>

                          <span className="inline-flex items-center gap-1">
                            <CalendarDays size={13} />
                            {formatDate(tuition.createdAt)}
                          </span>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-2">
                        <button
                          type="button"
                          disabled={busyTuitionId === tuition._id}
                          onClick={() =>
                            handleTuitionReview(tuition._id, "approved")
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 disabled:opacity-50"
                        >
                          <Check size={14} />
                          Approve
                        </button>

                        <button
                          type="button"
                          disabled={busyTuitionId === tuition._id}
                          onClick={() =>
                            handleTuitionReview(tuition._id, "rejected")
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                        >
                          <X size={14} />
                          Reject
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-xl border border-dashed border-gray-200 bg-[#F9FAF7] px-5 py-10 text-center">
                  <CircleCheck size={28} className="mx-auto text-emerald-500" />
                  <h3 className="mt-3 font-bold text-[#10182B]">
                    All caught up!
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    There are no tuition listings waiting for approval.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Revenue */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#10182B]">
                  Total Revenue
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Successful payments
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Wallet size={20} />
              </div>
            </div>

            <h3 className="mt-7 text-3xl font-extrabold tracking-tight text-[#10182B]">
              {loading ? "..." : formatMoney(totalRevenue, revenueCurrency)}
            </h3>

            <p className="mt-2 text-xs text-gray-400">
              Based on paid transactions recorded by Stripe
            </p>

            <Link
              href="/admin/transactions"
              className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[#718F2E] hover:text-[#10182B]"
            >
              View transactions <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        {/* Recent Users & Transactions */}
        <section className="grid gap-6 xl:grid-cols-2">
          {/* Recent Users */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#10182B]">
                  Recent Users
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Latest registered accounts
                </p>
              </div>

              <Link
                href="/admin/users"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#718F2E]"
              >
                View all <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mt-5 space-y-4">
              {loading ? (
                <p className="py-6 text-center text-sm text-gray-400">
                  Loading users...
                </p>
              ) : recentUsers.length ? (
                recentUsers.map((user) => (
                  <div key={user._id} className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C7F36B]/25 text-xs font-bold text-[#526D1D]">
                      {getInitials(user.name)}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#10182B]">
                        {user.name || "Unnamed user"}
                      </p>
                      <p className="truncate text-xs text-gray-500">
                        {user.email}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-semibold capitalize text-gray-600">
                        {user.role || "user"}
                      </span>
                      <p className="mt-1 text-[10px] text-gray-400">
                        {formatDate(user.createdAt)}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="py-6 text-center text-sm text-gray-400">
                  No users found.
                </p>
              )}
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#10182B]">
                  Recent Transactions
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Latest payment activity
                </p>
              </div>

              <Link
                href="/admin/transactions"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#718F2E]"
              >
                View all <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mt-5 space-y-4">
              {loading ? (
                <p className="py-6 text-center text-sm text-gray-400">
                  Loading transactions...
                </p>
              ) : recentPayments.length ? (
                recentPayments.map((payment) => (
                  <div key={payment._id} className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <CreditCard size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#10182B]">
                        {payment.userName || payment.userEmail || "Customer"}
                      </p>
                      <p className="truncate text-xs text-gray-500">
                        {payment.planName || "Plan"} ·{" "}
                        {formatDate(payment.paidAt)}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-sm font-bold text-[#10182B]">
                        {formatMoney(payment.amount, payment.currency)}
                      </p>
                      <span
                        className={`text-[10px] font-semibold capitalize ${
                          payment.paymentStatus === "paid"
                            ? "text-emerald-600"
                            : "text-amber-600"
                        }`}
                      >
                        {payment.paymentStatus || "unknown"}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center">
                  <BookOpen size={26} className="mx-auto text-gray-300" />
                  <p className="mt-3 text-sm text-gray-500">
                    No transactions recorded yet.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
