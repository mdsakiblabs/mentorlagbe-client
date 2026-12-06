"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import UpgradePlanCard from "@/components/dashboard/UpgradePlanCard";
import {
  Plus,
  BookOpen,
  Users,
  ClipboardList,
  ArrowUpRight,
  ArrowRight,
  Clock3,
  Sparkles,
  CircleCheck,
  Wallet,
  Search,
  RefreshCw,
  MapPin,
  CalendarDays,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const statConfig = [
  {
    key: "totalPosts",
    label: "Total Tuitions",
    note: "Your tuition listings",
    icon: BookOpen,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    key: "activePosts",
    label: "Active Tuitions",
    note: "Currently published",
    icon: CircleCheck,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
  },
  {
    key: "totalApplicants",
    label: "Total Applicants",
    note: "Student applications",
    icon: Users,
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    key: "currentPlan",
    label: "Current Plan",
    note: "Your membership",
    icon: Wallet,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
];

function getStatus(tuition) {
  if (tuition.approvalStatus === "pending") {
    return {
      label: "Pending Review",
      style: "bg-amber-50 text-amber-700",
    };
  }

  if (tuition.approvalStatus === "rejected") {
    return {
      label: "Rejected",
      style: "bg-red-50 text-red-600",
    };
  }

  if (tuition.isActive) {
    return {
      label: "Active",
      style: "bg-green-50 text-green-700",
    };
  }

  return {
    label: "Inactive",
    style: "bg-gray-100 text-gray-600",
  };
}

function formatFee(fee) {
  return `৳${Number(fee || 0).toLocaleString("en-BD")}`;
}

function formatDate(date) {
  if (!date) return "Recently created";

  return new Date(date).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function TutorDashboard() {
  const { data: session, isPending } = authClient.useSession();

  const [dashboardData, setDashboardData] = useState(null);
  const [tuitions, setTuitions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const tutorName = session?.user?.name?.split(" ")[0] || "Tutor";

  useEffect(() => {
    if (isPending) return;

    let cancelled = false;

    const loadDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        if (!session?.user) {
          throw new Error("Your session has expired. Please log in again.");
        }

        const { data, error: tokenError } = await authClient.token();

        if (tokenError) {
          throw new Error(
            tokenError.message || "Could not retrieve access token.",
          );
        }

        const token = data?.token;

        if (!token) {
          throw new Error("Access token is missing. Please log in again.");
        }

        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [statsResponse, tuitionsResponse] = await Promise.all([
          fetch(`${API_URL}/api/tuitions/my-stats`, {
            headers,
            credentials: "include",
          }),
          fetch(`${API_URL}/api/tuitions/my-tuitions`, {
            headers,
            credentials: "include",
          }),
        ]);

        const statsResult = await statsResponse.json();
        const tuitionsResult = await tuitionsResponse.json();

        if (!statsResponse.ok || !statsResult.success) {
          throw new Error(
            statsResult.message || "Failed to load tutor statistics.",
          );
        }

        if (!tuitionsResponse.ok || !tuitionsResult.success) {
          throw new Error(
            tuitionsResult.message || "Failed to load your tuition listings.",
          );
        }

        if (cancelled) return;

        setDashboardData(statsResult.data);
        setTuitions(tuitionsResult.data || []);
      } catch (err) {
        if (!cancelled) {
          console.error("Tutor dashboard error:", err);
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadDashboard();

    return () => {
      cancelled = true;
    };
  }, [isPending, session?.user?.id, session?.user?.email, refreshKey]);

  const stats = statConfig.map((item) => ({
    ...item,
    value:
      item.key === "currentPlan"
        ? dashboardData?.currentPlan
          ? dashboardData.currentPlan.charAt(0).toUpperCase() +
            dashboardData.currentPlan.slice(1)
          : "—"
        : (dashboardData?.[item.key] ?? "—"),
  }));

  return (
    <DashboardLayout role="tutor">
      <div className="space-y-8">
        {/* Welcome Section */}
        <section className="relative overflow-hidden rounded-[28px] bg-[#10182B] p-7 text-white sm:p-9 lg:p-10">
          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-[#C7F36B]/10 blur-3xl" />
          <div className="absolute bottom-0 right-24 h-40 w-40 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C7F36B]/20 bg-[#C7F36B]/10 px-3 py-1.5 text-xs font-semibold text-[#C7F36B]">
              <Sparkles size={14} />
              TUTOR WORKSPACE
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[42px] text-[#C7F36B]">
              {isPending ? "Welcome back!" : `Welcome back, ${tutorName}!`}
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-300 sm:text-base">
              Your teaching journey starts here. Manage your tuition posts,
              connect with students and grow your teaching career with
              MentorLagbe.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/tutor/tuitions/create"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C7F36B] px-5 py-3 text-sm font-bold !text-gray-900 transition hover:bg-[#b8e45b]"
              >
                <Plus size={18} />
                Post a Tuition
              </Link>

              <Link
                href="/tutor/tuitions"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.07] px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.13]"
              >
                Manage Tuitions
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-8 right-10 hidden lg:block">
            <div className="flex h-36 w-36 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#C7F36B]/10">
                <BookOpen
                  size={48}
                  className="text-[#C7F36B]"
                  strokeWidth={1.4}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Pro Upgrade */}
        <UpgradePlanCard
          role="tutor"
          currentPlan={dashboardData?.currentPlan || "Free"}
        />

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
              onClick={() => setRefreshKey((prev) => prev + 1)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        )}

        {/* Statistics */}
        <section>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-[#10182B]">
                Your Overview
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                A quick look at your teaching activity
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-gray-100 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#10182B]/5"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.iconBg}`}
                    >
                      <Icon size={21} className={stat.iconColor} />
                    </div>

                    <ArrowUpRight size={18} className="text-gray-300" />
                  </div>

                  <p className="mt-5 text-sm font-medium text-gray-500">
                    {stat.label}
                  </p>

                  <h3 className="mt-1 text-3xl font-extrabold tracking-tight text-[#10182B]">
                    {loading ? "..." : stat.value}
                  </h3>

                  <p className="mt-2 text-xs text-gray-400">{stat.note}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Main Content */}
        <section className="grid gap-6 xl:grid-cols-3">
          {/* Recent Tuitions */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6 xl:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#10182B]">
                  Recent Tuitions
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Keep track of your tuition listings
                </p>
              </div>

              <Link
                href="/tutor/tuitions"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#718F2E] hover:text-[#10182B]"
              >
                View all
                <ArrowRight size={16} />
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
              ) : tuitions.length > 0 ? (
                tuitions.slice(0, 4).map((tuition) => {
                  const status = getStatus(tuition);

                  return (
                    <div
                      key={tuition._id}
                      className="rounded-xl border border-gray-100 p-4 transition hover:border-[#C7F36B] hover:bg-[#FAFCF6]"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0">
                          <h3 className="font-bold text-[#10182B]">
                            {tuition.title}
                          </h3>

                          <p className="mt-1 text-sm text-gray-500">
                            {tuition.subject} · {tuition.classLevel}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-500">
                            <span className="inline-flex items-center gap-1">
                              <MapPin size={13} />
                              {tuition.location || tuition.mode}
                            </span>

                            <span className="inline-flex items-center gap-1">
                              <CalendarDays size={13} />
                              {formatDate(tuition.createdAt)}
                            </span>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${status.style}`}
                          >
                            {status.label}
                          </span>

                          <p className="font-bold text-[#718F2E]">
                            {formatFee(tuition.monthlyFee)}
                            <span className="text-xs font-normal text-gray-400">
                              /mo
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-[#F9FAF7] px-5 py-10 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C7F36B]/20">
                    <BookOpen size={26} className="text-[#718F2E]" />
                  </div>

                  <h3 className="mt-4 text-base font-bold text-[#10182B]">
                    Your teaching journey starts here
                  </h3>

                  <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                    You haven't created any tuition posts yet. Create your first
                    listing and start connecting with students.
                  </p>

                  <Link
                    href="/tutor/tuitions/create"
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#10182B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D2B49]"
                  >
                    <Plus size={17} />
                    Create Your First Tuition
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6">
            <h2 className="text-lg font-bold text-[#10182B]">Quick Actions</h2>
            <p className="mt-1 text-sm text-gray-500">
              Shortcuts to your workspace
            </p>

            <div className="mt-6 space-y-3">
              <Link
                href="/tutor/tuitions/create"
                className="group flex items-center gap-3 rounded-xl border border-gray-100 p-4 transition hover:border-[#C7F36B] hover:bg-[#C7F36B]/10"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C7F36B]/20 text-[#718F2E]">
                  <Plus size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-[#10182B]">
                    Post a Tuition
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Create a new listing
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-gray-400 transition group-hover:text-[#718F2E]"
                />
              </Link>

              <Link
                href="/tutor/tuitions"
                className="group flex items-center gap-3 rounded-xl border border-gray-100 p-4 transition hover:border-[#C7F36B] hover:bg-[#C7F36B]/10"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <ClipboardList size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-[#10182B]">
                    My Tuitions
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Manage your listings
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-gray-400 transition group-hover:text-[#718F2E]"
                />
              </Link>

              <Link
                href="/tutor/applications"
                className="group flex items-center gap-3 rounded-xl border border-gray-100 p-4 transition hover:border-[#C7F36B] hover:bg-[#C7F36B]/10"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                  <Users size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-[#10182B]">
                    Applications
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Review student applications
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-gray-400 transition group-hover:text-[#718F2E]"
                />
              </Link>
            </div>
          </div>
        </section>

        {/* Bottom Information */}
        <section className="grid gap-5 md:grid-cols-2">
          <div className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50">
              <Clock3 size={23} className="text-amber-600" />
            </div>

            <div>
              <h3 className="font-bold text-[#10182B]">Tuition Approval</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                New tuition posts are reviewed by the admin team before they
                become visible to students.
              </p>
            </div>
          </div>

          <div className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50">
              <Search size={23} className="text-green-600" />
            </div>

            <div>
              <h3 className="font-bold text-[#10182B]">Reach More Students</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Keep your tuition information clear and complete to help
                students find the right learning opportunity.
              </p>
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
