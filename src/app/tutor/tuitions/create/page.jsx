"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, LoaderCircle, PlusCircle } from "lucide-react";
import { toast } from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

const initialForm = {
  title: "",
  subject: "",
  classLevel: "",
  mode: "Online",
  location: "",
  monthlyFee: "",
  daysPerWeek: "4",
  bannerImage: "",
  description: "",
};

export default function CreateTuitionPage() {
  const router = useRouter();

  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (formData.mode === "Offline" && !formData.location.trim()) {
      toast.error("Location is required for offline tuition.");
      return;
    }

    try {
      setLoading(true);

      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        throw new Error("Authentication failed. Please login again.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tuitions`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.token}`,
          },
          credentials: "include",
          body: JSON.stringify({
            ...formData,
            monthlyFee: Number(formData.monthlyFee),
            daysPerWeek: Number(formData.daysPerWeek),
          }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to create tuition.");
      }

      toast.success(result.message || "Tuition created successfully!");

      setFormData(initialForm);
      router.push("/tutor/tuitions");
      router.refresh();
    } catch (error) {
      console.error("Create tuition error:", error);
      toast.error(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout role="tutor">
      <div className="max-w-4xl mx-auto space-y-7">
        <div>
          <Link
            href="/tutor/tuitions"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#10182B] transition mb-5"
          >
            <ArrowLeft size={17} />
            Back to My Tuitions
          </Link>

          <p className="text-sm text-gray-400 font-medium">
            Find students who need your expertise
          </p>

          <h1 className="text-2xl font-bold text-[#10182B] mt-1">
            Post a Tuition
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Provide accurate details to help students find your tuition offer.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-8 space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-[#10182B] mb-2">
                Tuition Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Mathematics Tutor for Class 9"
                required
                maxLength={100}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#10182B] focus:ring-2 focus:ring-[#10182B]/5 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#10182B] mb-2">
                Subject *
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="e.g. Mathematics"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#10182B] text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#10182B] mb-2">
                Class Level *
              </label>
              <input
                type="text"
                name="classLevel"
                value={formData.classLevel}
                onChange={handleChange}
                placeholder="e.g. Class 9"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#10182B] text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#10182B] mb-2">
                Teaching Mode *
              </label>
              <select
                name="mode"
                value={formData.mode}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white outline-none focus:border-[#10182B] text-sm"
              >
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
              </select>
            </div>

            {formData.mode === "Offline" && (
              <div>
                <label className="block text-sm font-semibold text-[#10182B] mb-2">
                  Location *
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Khulna, Bangladesh"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#10182B] text-sm"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-[#10182B] mb-2">
                Monthly Fee (৳) *
              </label>
              <input
                type="number"
                name="monthlyFee"
                value={formData.monthlyFee}
                onChange={handleChange}
                placeholder="e.g. 3000"
                min="1"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#10182B] text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#10182B] mb-2">
                Days Per Week *
              </label>
              <select
                name="daysPerWeek"
                value={formData.daysPerWeek}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white outline-none focus:border-[#10182B] text-sm"
              >
                {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                  <option key={day} value={day}>
                    {day} {day === 1 ? "Day" : "Days"}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-[#10182B] mb-2">
                Banner Image URL
                <span className="font-normal text-gray-400"> (Optional)</span>
              </label>
              <input
                type="url"
                name="bannerImage"
                value={formData.bannerImage}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#10182B] text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-[#10182B] mb-2">
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your teaching experience, lesson plan and what students can expect..."
                rows={5}
                required
                maxLength={1000}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#10182B] focus:ring-2 focus:ring-[#10182B]/5 text-sm resize-y"
              />
              <p className="text-xs text-gray-400 text-right mt-1">
                {formData.description.length}/1000
              </p>
            </div>
          </div>

          <div className="pt-5 border-t border-gray-100 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-xs text-gray-400">
              Your post will be reviewed by an admin before approval.
            </p>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#10182B] text-white text-sm font-semibold hover:bg-[#1d2b49] transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <LoaderCircle size={17} className="animate-spin" />
                  Publishing...
                </>
              ) : (
                <>
                  <PlusCircle size={17} />
                  Publish Tuition
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
