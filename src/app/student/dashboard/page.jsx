"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import UpgradePlanCard from "@/components/dashboard/UpgradePlanCard";
import {
  ArrowRight,
  BookOpen,
  FileText,
  Search,
  Clock3,
  CheckCircle2,
  GraduationCap,
  Sparkles,
  CalendarDays,
  Plus,
  RefreshCw,
} from "lucide-react";

const initialStats = [
  {
    label: "Total Applications",
    value: "—",
    note: "Your submitted applications",
    icon: FileText,
    iconStyle: "bg-blue-50 text-blue-600",
  },
  {
    label: "Accepted",
    value: "—",
    note: "Successfully accepted",
    icon: CheckCircle2,
    iconStyle: "bg-emerald-50 text-emerald-600",
  },
  {
    label: "Pending",
    value: "—",
    note: "Waiting for tutor response",
    icon: Clock3,
    iconStyle: "bg-amber-50 text-amber-600",
  },
  {
    label: "Current Plan",
    value: "—",
    note: "Explore your upgrade options",
    icon: Sparkles,
    iconStyle: "bg-purple-50 text-purple-600",
  },
];

const statusStyles = {
  accepted: "bg-emerald-50 text-emerald-700",
  pending: "bg-amber-50 text-amber-700",
  rejected: "bg-red-50 text-red-700",
};

function formatDate(date) {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function StudentDashboard() {
  const { data: session, isPending } = authClient.useSession();

  const [stats, setStats] = useState(initialStats);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const studentName = session?.user?.name?.split(" ")[0] || "Student";

  useEffect(() => {
    if (isPending || !session?.user) return;

    let isMounted = true;

    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        const tokenResponse = await authClient.token();
        const token = tokenResponse?.data?.token;

        if (tokenResponse?.error || !token) {
          throw new Error("Unable to authenticate your request.");
        }

        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const baseUrl = process.env.NEXT_PUBLIC_API_URL;

        const [statsResponse, applicationsResponse] = await Promise.all([
          fetch(`${baseUrl}/api/applications/my-stats`, {
            headers,
            credentials: "include",
          }),
          fetch(`${baseUrl}/api/applications/my-applications`, {
            headers,
            credentials: "include",
          }),
        ]);

        if (!statsResponse.ok || !applicationsResponse.ok) {
          console.log("Stats API:", statsResponse.status);
          console.log("Applications API:", applicationsResponse.status);

          console.log("Stats Response:", await statsResponse.clone().text());
          console.log(
            "Applications Response:",
            await applicationsResponse.clone().text(),
          );

          throw new Error("Failed to load dashboard data.");
        }

        const statsResult = await statsResponse.json();
        const applicationsResult = await applicationsResponse.json();

        if (!statsResult.success || !applicationsResult.success) {
          throw new Error("Unable to retrieve your dashboard information.");
        }

        if (!isMounted) return;

        const statsData = statsResult.data || {};
        const applicationList = applicationsResult.data || [];

        setStats([
          {
            ...initialStats[0],
            value: statsData.totalApplied ?? 0,
          },
          {
            ...initialStats[1],
            value: statsData.acceptedApplications ?? 0,
          },
          {
            ...initialStats[2],
            value: statsData.pendingApplications ?? 0,
          },
          {
            ...initialStats[3],
            value: statsData.currentPlan || "Free",
          },
        ]);

        setApplications(
          [...applicationList]
            .sort(
              (a, b) => new Date(b.appliedAt || 0) - new Date(a.appliedAt || 0),
            )
            .slice(0, 3),
        );
      } catch (err) {
        console.error("Student dashboard error:", err);

        if (isMounted) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchDashboardData();

    return () => {
      isMounted = false;
    };
  }, [isPending, session?.user]);

  return (
    <DashboardLayout role="student">
      <div className="space-y-8">
        {/* Welcome Section */}
        <section className="relative overflow-hidden rounded-3xl bg-[#10182B] p-7 sm:p-9 text-white">
          <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-[#C7F36B]/10 blur-3xl" />
          <div className="absolute right-28 bottom-[-100px] h-56 w-56 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C7F36B]/20 bg-[#C7F36B]/10 px-3 py-1.5 text-xs font-semibold text-[#C7F36B]">
                <Sparkles size={14} />
                YOUR LEARNING SPACE
              </div>

              <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight text-[#C7F36B]">
                {isPending ? "Welcome back!" : `Welcome back, ${studentName}!`}
              </h2>

              <p className="mt-3 max-w-lg text-sm sm:text-base leading-7 text-gray-300">
                Your next learning opportunity is waiting. Discover suitable
                tutors and take the next step towards your academic goals.
              </p>

              <Link
                href="/tuitions"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#C7F36B] px-5 py-3 text-sm font-bold !text-gray-900 transition hover:bg-[#b8e45b]"
              >
                Explore Tuitions
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="hidden sm:flex h-36 w-36 lg:h-44 lg:w-44 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
              <div className="flex h-24 w-24 lg:h-28 lg:w-28 items-center justify-center rounded-full bg-[#C7F36B]/10">
                <GraduationCap
                  size={58}
                  strokeWidth={1.4}
                  className="text-[#C7F36B]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-[#10182B]">
                Your Overview
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                A snapshot of your learning activity
              </p>
            </div>

            <span className="rounded-lg bg-white border border-gray-100 px-3 py-1.5 text-xs font-medium text-gray-500">
              Account Summary
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-gray-100 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#10182B]/5"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.iconStyle}`}
                    >
                      <Icon size={21} />
                    </div>

                    <span className="text-xs font-medium text-gray-400">
                      Overview
                    </span>
                  </div>

                  <p className="mt-5 text-sm font-medium text-gray-500">
                    {item.label}
                  </p>

                  <h3 className="mt-1 text-3xl font-bold text-[#10182B]">
                    {loading ? "..." : item.value}
                  </h3>

                  <p className="mt-2 text-xs text-gray-400">{item.note}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Pro Upgrade */}
        <UpgradePlanCard
          role="student"
          currentPlan={
            stats.find((item) => item.label === "Current Plan")?.value || "Free"
          }
        />

        {/* Main Dashboard Grid */}
        <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Applications */}
          <div className="xl:col-span-2 rounded-2xl border border-gray-100 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#10182B]">
                  Recent Applications
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Track your latest tuition applications
                </p>
              </div>

              <Link
                href="/student/applications"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#83A92C] hover:text-[#10182B] transition"
              >
                View all <ArrowRight size={15} />
              </Link>
            </div>

            <div className="mt-7">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <RefreshCw
                    size={24}
                    className="animate-spin text-[#83A92C]"
                  />
                  <p className="mt-3 text-sm text-gray-500">
                    Loading your applications...
                  </p>
                </div>
              ) : error ? (
                <div className="rounded-xl border border-red-100 bg-red-50 px-5 py-10 text-center">
                  <p className="text-sm font-medium text-red-600">{error}</p>
                  <p className="mt-2 text-xs text-red-500">
                    Please refresh the page and try again.
                  </p>
                </div>
              ) : applications.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 bg-[#F7F8F4]/70 px-5 py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <FileText size={26} className="text-gray-400" />
                  </div>

                  <h3 className="mt-4 font-bold text-[#10182B]">
                    Your applications will appear here
                  </h3>

                  <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                    Once you apply for a tuition, you can monitor its status and
                    track tutor responses from here.
                  </p>

                  <Link
                    href="/tuitions"
                    className="mt-5 inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#10182B] hover:border-[#C7F36B] transition"
                  >
                    Find your first tuition <ArrowRight size={16} />
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {applications.map((application) => {
                    const status =
                      application.status?.toLowerCase() || "pending";

                    return (
                      <div
                        key={application._id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-gray-100 p-4 transition hover:border-[#C7F36B]/70"
                      >
                        <div className="min-w-0">
                          <h3 className="truncate font-bold text-[#10182B]">
                            {application.tuitionTitle || "Untitled Tuition"}
                          </h3>

                          <p className="mt-1 text-sm text-gray-500">
                            {application.subject || "Subject unavailable"}
                            {application.tutorName
                              ? ` · ${application.tutorName}`
                              : ""}
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            Applied on {formatDate(application.appliedAt)}
                          </p>
                        </div>

                        <span
                          className={`w-fit shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                            statusStyles[status] || "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {status}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6">
            <h2 className="text-lg font-bold text-[#10182B]">Quick Actions</h2>
            <p className="mt-1 text-sm text-gray-500">Get things done faster</p>

            <div className="mt-6 space-y-3">
              <Link
                href="/tuitions"
                className="group flex items-center gap-3 rounded-xl border border-gray-100 p-4 transition hover:border-[#C7F36B] hover:bg-[#C7F36B]/5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C7F36B]/20 text-[#83A92C]">
                  <Search size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-[#10182B]">
                    Find Tuitions
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Discover available opportunities
                  </p>
                </div>

                <ArrowRight
                  size={17}
                  className="text-gray-400 transition group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/student/applications"
                className="group flex items-center gap-3 rounded-xl border border-gray-100 p-4 transition hover:border-[#C7F36B] hover:bg-[#C7F36B]/5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <FileText size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-[#10182B]">
                    My Applications
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Review your application activity
                  </p>
                </div>

                <ArrowRight
                  size={17}
                  className="text-gray-400 transition group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/student/profile"
                className="group flex items-center gap-3 rounded-xl border border-gray-100 p-4 transition hover:border-[#C7F36B] hover:bg-[#C7F36B]/5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
                  <Plus size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-[#10182B]">
                    Complete Profile
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Keep your information updated
                  </p>
                </div>

                <ArrowRight
                  size={17}
                  className="text-gray-400 transition group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </section>

        {/* Bottom Information */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <CalendarDays size={21} />
            </div>

            <div>
              <h3 className="font-bold text-[#10182B]">Stay Updated</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Keep an eye on your application responses and upcoming learning
                opportunities.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-2xl border border-[#C7F36B]/40 bg-[#C7F36B]/10 p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#83A92C]">
              <BookOpen size={21} />
            </div>

            <div>
              <h3 className="font-bold text-[#10182B]">Keep Learning</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                The right tutor can make a difference. Start exploring
                opportunities today.
              </p>
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
