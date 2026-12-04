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
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

export default function MyTuitionsPage() {
  const { data: session, isPending } = authClient.useSession();

  const [tuitions, setTuitions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedTuition, setSelectedTuition] = useState(null);
  const [deleting, setDeleting] = useState(false);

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

  const handleDelete = async () => {
    if (!selectedTuition) return;

    try {
      setDeleting(true);

      const { data, error: tokenError } = await authClient.token();

      if (tokenError || !data?.token) {
        throw new Error("Authentication failed. Please login again.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tuitions/${selectedTuition._id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
          credentials: "include",
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to delete tuition.");
      }

      setTuitions((prev) =>
        prev.filter((tuition) => tuition._id !== selectedTuition._id),
      );

      setSelectedTuition(null);
      toast.success("Tuition deleted successfully!");
    } catch (err) {
      console.error("Delete tuition error:", err);
      toast.error(err.message || "Something went wrong.");
    } finally {
      setDeleting(false);
    }
  };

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

                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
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

                <div className="flex items-center gap-3 mt-5">
                  <Link
                    href={`/tutor/tuitions/edit/${tuition._id}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 border border-gray-200 text-[#10182B] hover:bg-gray-50 px-4 py-2.5 rounded-xl text-sm font-semibold transition"
                  >
                    <Pencil size={16} />
                    Edit
                  </Link>

                  <button
                    onClick={() => setSelectedTuition(tuition)}
                    className="flex-1 inline-flex items-center justify-center gap-2 border border-red-100 text-red-600 hover:bg-red-50 px-4 py-2.5 rounded-xl text-sm font-semibold transition"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {selectedTuition && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center text-red-600">
                <Trash2 size={23} />
              </div>

              <button
                onClick={() => setSelectedTuition(null)}
                disabled={deleting}
                className="text-gray-400 hover:text-gray-700 transition disabled:opacity-50"
                aria-label="Close modal"
              >
                <X size={21} />
              </button>
            </div>

            <h2 className="text-xl font-bold text-[#10182B] mt-5">
              Delete Tuition?
            </h2>

            <p className="text-sm text-gray-500 leading-6 mt-2">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-[#10182B]">
                "{selectedTuition.title}"
              </span>
              ? This action cannot be undone.
            </p>

            <div className="flex gap-3 mt-7">
              <button
                onClick={() => setSelectedTuition(null)}
                disabled={deleting}
                className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 transition disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 px-4 py-3 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition disabled:opacity-60 inline-flex items-center justify-center gap-2"
              >
                {deleting ? (
                  <>
                    <LoaderCircle size={16} className="animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={16} />
                    Yes, Delete
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
