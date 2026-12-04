"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Plus,
  BookOpen,
  MapPin,
  CalendarDays,
  Banknote,
  LoaderCircle,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

export default function MyTuitionsPage() {
  const { data: session, isPending } = authClient.useSession();

  const [tuitions, setTuitions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTuitions = async () => {
    try {
      setLoading(true);
      setError("");

      const { data, error: tokenError } = await authClient.token();

      if (tokenError || !data?.token) {
        throw new Error("Authentication failed. Please login again.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tuitions/my-tuitions`,
        {
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
          credentials: "include",
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load tuitions.");
      }

      setTuitions(result.data || []);
    } catch (err) {
      console.error("My tuitions error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isPending && session?.user) {
      fetchTuitions();
    }

    if (!isPending && !session?.user) {
      setLoading(false);
      setError("Please login to view your tuitions.");
    }
  }, [isPending, session]);

  const getApprovalStyle = (status) => {
    switch (status) {
      case "approved":
        return "bg-green-50 text-green-700";
      case "pending":
        return "bg-amber-50 text-amber-700";
      case "rejected":
        return "bg-red-50 text-red-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <DashboardLayout role="tutor">
      <div className="space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm text-gray-400 font-medium">
              Manage your tuition posts
            </p>
            <h1 className="text-2xl font-bold text-[#10182B] mt-1">
              My Tuitions
            </h1>
            <p className="text-sm text-gray-500 mt-2">
              View and manage all your posted tuition opportunities.
            </p>
          </div>

          <Link
            href="/tutor/tuitions/create"
            className="inline-flex items-center justify-center gap-2 bg-[#10182B] text-white px-5 py-3 rounded-xl text-sm font-semibold hover:bg-[#1d2b49] transition"
          >
            <Plus size={18} />
            Post a Tuition
          </Link>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Tuitions</p>
              <h2 className="text-3xl font-bold text-[#10182B] mt-1">
                {tuitions.length}
              </h2>
            </div>

            <div className="w-12 h-12 rounded-xl bg-[#C7F36B]/30 flex items-center justify-center text-[#10182B]">
              <BookOpen size={23} />
            </div>
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl border border-gray-100 py-20 flex flex-col items-center justify-center">
            <LoaderCircle size={32} className="animate-spin text-[#10182B]" />
            <p className="text-sm text-gray-500 mt-4">
              Loading your tuitions...
            </p>
          </div>
        ) : error ? (
          <div className="bg-white rounded-2xl border border-red-100 p-8 text-center">
            <AlertCircle size={32} className="text-red-500 mx-auto" />
            <p className="text-gray-700 font-medium mt-3">{error}</p>
            <button
              onClick={fetchTuitions}
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#10182B] text-white text-sm font-medium"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        ) : tuitions.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 py-16 px-5 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mx-auto text-gray-400">
              <BookOpen size={28} />
            </div>
            <h3 className="text-lg font-bold text-[#10182B] mt-5">
              No Tuitions Yet
            </h3>
            <p className="text-sm text-gray-500 mt-2 max-w-sm mx-auto">
              You haven't posted any tuition opportunities yet. Create your
              first post to get started.
            </p>
            <Link
              href="/tutor/tuitions/create"
              className="inline-flex items-center gap-2 mt-6 bg-[#10182B] text-white px-5 py-3 rounded-xl text-sm font-semibold"
            >
              <Plus size={17} />
              Create Tuition
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
            {tuitions.map((tuition) => (
              <article
                key={tuition._id}
                className="bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-lg hover:shadow-[#10182B]/5 transition"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      {tuition.subject}
                    </span>
                    <h3 className="text-lg font-bold text-[#10182B] mt-1">
                      {tuition.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      {tuition.classLevel}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 capitalize text-xs font-semibold px-3 py-1.5 rounded-full ${getApprovalStyle(
                      tuition.approvalStatus,
                    )}`}
                  >
                    {tuition.approvalStatus || "Unknown"}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-6">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Banknote size={17} className="text-gray-400" />৳
                    {Number(tuition.monthlyFee || 0).toLocaleString("en-BD")}
                    /month
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <CalendarDays size={17} className="text-gray-400" />
                    {tuition.daysPerWeek} days/week
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin size={17} className="text-gray-400" />
                    {tuition.location || tuition.mode || "Not specified"}
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        tuition.isActive ? "bg-green-500" : "bg-gray-400"
                      }`}
                    />
                    <span
                      className={
                        tuition.isActive ? "text-green-700" : "text-gray-500"
                      }
                    >
                      {tuition.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>

                {tuition.description && (
                  <p className="text-sm text-gray-500 leading-6 mt-5 pt-4 border-t border-gray-100 line-clamp-2">
                    {tuition.description}
                  </p>
                )}

                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs text-gray-400">
                    Posted{" "}
                    {tuition.createdAt
                      ? new Date(tuition.createdAt).toLocaleDateString(
                          "en-GB",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          },
                        )
                      : "Recently"}
                  </span>

                  <span className="text-xs font-medium text-gray-400">
                    {tuition.mode}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
