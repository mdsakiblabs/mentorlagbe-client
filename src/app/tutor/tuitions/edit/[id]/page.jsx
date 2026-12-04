"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, LoaderCircle, Save } from "lucide-react";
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

export default function EditTuitionPage() {
  const params = useParams();
  const router = useRouter();
  const tuitionId = params.id;

  const { data: session, isPending } = authClient.useSession();

  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isPending) return;

    if (!session?.user) {
      setError("Please login to edit your tuition.");
      setLoading(false);
      return;
    }

    const fetchTuition = async () => {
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
          throw new Error(result.message || "Failed to load tuition.");
        }

        const tuition = (result.data || []).find(
          (item) => item._id === tuitionId,
        );

        if (!tuition) {
          throw new Error("Tuition not found or you do not own this tuition.");
        }

        setFormData({
          title: tuition.title || "",
          subject: tuition.subject || "",
          classLevel: tuition.classLevel || "",
          mode: tuition.mode || "Online",
          location: tuition.location || "",
          monthlyFee: String(tuition.monthlyFee ?? ""),
          daysPerWeek: String(tuition.daysPerWeek ?? 4),
          bannerImage: tuition.bannerImage || "",
          description: tuition.description || "",
        });
      } catch (err) {
        console.error("Fetch tuition error:", err);
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchTuition();
  }, [isPending, session, tuitionId]);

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
      setSaving(true);

      const { data, error: tokenError } = await authClient.token();

      if (tokenError || !data?.token) {
        throw new Error("Authentication failed. Please login again.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tuitions/${tuitionId}`,
        {
          method: "PATCH",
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
        throw new Error(result.message || "Failed to update tuition.");
      }

      toast.success(result.message || "Tuition updated successfully!");

      router.push("/tutor/tuitions");
      router.refresh();
    } catch (err) {
      console.error("Update tuition error:", err);
      toast.error(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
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
            Manage your tuition information
          </p>

          <h1 className="text-2xl font-bold text-[#10182B] mt-1">
            Edit Tuition
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Update your tuition details below.
          </p>
        </div>

        {loading ? (
          <div className="bg-white border border-gray-100 rounded-2xl py-20 flex flex-col items-center justify-center">
            <LoaderCircle size={32} className="animate-spin text-[#10182B]" />
            <p className="text-sm text-gray-500 mt-4">
              Loading tuition details...
            </p>
          </div>
        ) : error ? (
          <div className="bg-white border border-red-100 rounded-2xl p-8 text-center">
            <p className="text-red-600 font-medium">{error}</p>
            <Link
              href="/tutor/tuitions"
              className="inline-flex mt-5 px-5 py-2.5 rounded-xl bg-[#10182B] text-white text-sm font-semibold"
            >
              Back to My Tuitions
            </Link>
          </div>
        ) : (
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
                  required
                  maxLength={100}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#10182B] text-sm"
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
                    required
                    placeholder="e.g. Khulna, Bangladesh"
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
                  Banner Image URL (Optional)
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
                  rows={5}
                  required
                  maxLength={1000}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#10182B] text-sm resize-y"
                />
                <p className="text-xs text-gray-400 text-right mt-1">
                  {formData.description.length}/1000
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-gray-100 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className="text-xs text-gray-400">
                Make sure your tuition information is accurate.
              </p>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#10182B] text-white text-sm font-semibold hover:bg-[#1d2b49] transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {saving ? (
                  <>
                    <LoaderCircle size={17} className="animate-spin" />
                    Saving Changes...
                  </>
                ) : (
                  <>
                    <Save size={17} />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </DashboardLayout>
  );
}
