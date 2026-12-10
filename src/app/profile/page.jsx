"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import toast from "react-hot-toast";
import {
  UserRound,
  Mail,
  Phone,
  Camera,
  ShieldCheck,
  Sparkles,
  Crown,
  Save,
  RotateCcw,
  Loader2,
  ImagePlus,
  CheckCircle2,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const roleLabels = {
  student: "Student",
  tutor: "Tutor",
  admin: "Administrator",
};

export default function ProfilePage() {
  const router = useRouter();
  const fileInputRef = useRef(null);

  const { data: session, isPending } = authClient.useSession();

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    bio: "",
    image: "",
    role: "",
    plan: "free",
  });

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    bio: "",
    image: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace("/login");
    }
  }, [isPending, session, router]);

  useEffect(() => {
    if (!session?.user) return;

    let active = true;

    const loadProfile = async () => {
      try {
        setLoading(true);

        const tokenResponse = await authClient.token();
        const token = tokenResponse?.data?.token;

        if (tokenResponse?.error || !token) {
          throw new Error("Unable to authenticate your request.");
        }

        const response = await fetch(`${API_URL}/api/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          credentials: "include",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to load profile.");
        }

        const user = result.data;

        const profileData = {
          name: user.name || "",
          email: user.email || "",
          phone: user.phone || "",
          bio: user.bio || "",
          image: user.image || "",
          role: user.role || "student",
          plan: user.plan || "free",
        };

        if (!active) return;

        setProfile(profileData);
        setFormData({
          name: profileData.name,
          phone: profileData.phone,
          bio: profileData.bio,
          image: profileData.image,
        });
        setPreview(profileData.image);
      } catch (error) {
        toast.error(error.message || "Failed to load profile.");
      } finally {
        if (active) setLoading(false);
      }
    };

    loadProfile();

    return () => {
      active = false;
    };
  }, [session]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageSelect = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      toast.error("Only JPG, PNG and WebP images are allowed.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB.");
      return;
    }

    const localPreview = URL.createObjectURL(file);
    setPreview(localPreview);

    try {
      setUploading(true);

      const tokenResponse = await authClient.token();
      const token = tokenResponse?.data?.token;

      if (!token) {
        throw new Error("Authentication failed.");
      }

      const uploadData = new FormData();
      uploadData.append("image", file);

      const response = await fetch(`${API_URL}/api/upload-image/profile`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        credentials: "include",
        body: uploadData,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Image upload failed.");
      }

      const imageUrl = result.data.imageUrl;

      setFormData((prev) => ({
        ...prev,
        image: imageUrl,
      }));

      setPreview(imageUrl);
      toast.success("Profile picture uploaded.");
    } catch (error) {
      setPreview(formData.image || "");
      toast.error(error.message || "Image upload failed.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleReset = () => {
    setFormData({
      name: profile.name,
      phone: profile.phone,
      bio: profile.bio,
      image: profile.image,
    });

    setPreview(profile.image);
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (formData.name.trim().length < 2) {
      toast.error("Name must contain at least 2 characters.");
      return;
    }

    if (formData.name.trim().length > 80) {
      toast.error("Name cannot exceed 80 characters.");
      return;
    }

    if (formData.phone.length > 20) {
      toast.error("Phone number cannot exceed 20 characters.");
      return;
    }

    if (formData.bio.length > 500) {
      toast.error("Bio cannot exceed 500 characters.");
      return;
    }

    if (uploading) {
      toast.error("Please wait for image upload to finish.");
      return;
    }

    try {
      setSaving(true);

      const tokenResponse = await authClient.token();
      const token = tokenResponse?.data?.token;

      if (!token) {
        throw new Error("Authentication failed.");
      }

      const response = await fetch(`${API_URL}/api/profile`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          bio: formData.bio.trim(),
          image: formData.image,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Profile update failed.");
      }

      const updatedUser = result.data;

      setProfile((prev) => ({
        ...prev,
        ...updatedUser,
      }));

      setFormData({
        name: updatedUser.name || "",
        phone: updatedUser.phone || "",
        bio: updatedUser.bio || "",
        image: updatedUser.image || "",
      });

      setPreview(updatedUser.image || "");
      toast.success("Profile updated successfully.");
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  const completedFields = [
    formData.name.trim(),
    profile.email,
    formData.phone.trim(),
    formData.bio.trim(),
    formData.image,
  ].filter(Boolean).length;

  const completion = Math.round((completedFields / 5) * 100);

  if (isPending || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F8F4]">
        <Loader2 className="animate-spin text-[#A3E635]" size={34} />
      </div>
    );
  }

  if (!session?.user) return null;

  const role = profile.role || "student";

  return (
    <DashboardLayout role={role}>
      <div className="max-w-6xl mx-auto space-y-7">
        {/* Header */}
        <div>
          <p className="text-sm font-semibold text-[#84A72C] mb-2">
            ACCOUNT SETTINGS
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#10182B]">
            My Profile
          </h1>
          <p className="text-sm text-slate-500 mt-2">
            Manage your personal information and account details.
          </p>
        </div>

        {/* Profile Hero */}
        <div className="relative overflow-hidden rounded-3xl bg-[#10182B] p-6 sm:p-8 text-white">
          <div className="absolute -right-16 -top-24 w-72 h-72 rounded-full bg-[#A3E635]/10 blur-3xl" />

          <div className="relative flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="relative shrink-0">
              <div className="w-24 h-24 rounded-2xl bg-white/10 border border-white/15 overflow-hidden flex items-center justify-center">
                {preview ? (
                  <img
                    src={preview}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <UserRound size={38} className="text-[#A3E635]" />
                )}
              </div>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="absolute -bottom-2 -right-2 w-9 h-9 rounded-xl bg-[#A3E635] text-[#10182B] flex items-center justify-center shadow-lg disabled:opacity-50"
                aria-label="Change profile picture"
              >
                {uploading ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <Camera size={17} />
                )}
              </button>
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="text-xl sm:text-2xl font-bold truncate text-[#A3E635]">
                {profile.name || "Your Name"}
              </h2>
              <p className="text-sm text-slate-300 mt-1 break-all">
                {profile.email}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-semibold flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-[#A3E635]" />
                  {roleLabels[role] || role}
                </span>

                {role !== "admin" && (
                  <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-semibold flex items-center gap-1.5">
                    {profile.plan === "pro" ? (
                      <Crown size={14} className="text-amber-300" />
                    ) : (
                      <Sparkles size={14} className="text-[#A3E635]" />
                    )}
                    {profile.plan === "pro" ? "Pro Member" : "Free Plan"}
                  </span>
                )}
              </div>
            </div>

            <div className="sm:text-right">
              <p className="text-xs text-slate-400 mb-1">Profile completion</p>
              <p className="text-3xl font-bold text-[#A3E635]">{completion}%</p>
              <div className="w-32 h-1.5 rounded-full bg-white/15 mt-2 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#A3E635] transition-all"
                  style={{ width: `${completion}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Edit Form */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-7">
            <div className="mb-7">
              <h2 className="text-lg font-bold text-[#10182B]">
                Personal Information
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Keep your profile information up to date.
              </p>
            </div>

            <form onSubmit={handleSave} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <UserRound
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    maxLength={80}
                    required
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-[#A3E635] focus:ring-2 focus:ring-[#A3E635]/20 text-sm"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="email"
                    value={profile.email}
                    readOnly
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-500 outline-none text-sm cursor-not-allowed"
                  />
                </div>
                <p className="text-xs text-slate-400 mt-2">
                  Email address cannot be changed here.
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength={20}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-[#A3E635] focus:ring-2 focus:ring-[#A3E635]/20 text-sm"
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-semibold text-slate-700">
                    About Me
                  </label>
                  <span className="text-xs text-slate-400">
                    {formData.bio.length}/500
                  </span>
                </div>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  maxLength={500}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-[#A3E635] focus:ring-2 focus:ring-[#A3E635]/20 text-sm resize-none"
                  placeholder="Write a short introduction about yourself..."
                />
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageSelect}
                className="hidden"
              />

              <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={saving || uploading}
                  className="px-5 py-3 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <RotateCcw size={16} />
                  Reset Changes
                </button>

                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="px-6 py-3 rounded-xl bg-[#A3E635] text-[#10182B] text-sm font-bold hover:bg-[#b4ef55] disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {saving ? (
                    <Loader2 size={17} className="animate-spin" />
                  ) : (
                    <Save size={17} />
                  )}
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>

          {/* Account Summary */}
          <div className="space-y-5">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <h3 className="font-bold text-[#10182B] mb-5">
                Account Overview
              </h3>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <ShieldCheck size={19} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Account Role</p>
                    <p className="text-sm font-bold text-slate-700">
                      {roleLabels[role] || role}
                    </p>
                  </div>
                </div>

                {role !== "admin" && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                      <Sparkles size={19} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Current Plan</p>
                      <p className="text-sm font-bold text-slate-700 capitalize">
                        {profile.plan || "Free"}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <CheckCircle2 size={19} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Profile Status</p>
                    <p className="text-sm font-bold text-emerald-600">Active</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#EAF5D8] border border-[#D8EAB8] p-5">
              <div className="w-10 h-10 rounded-xl bg-white text-[#719B25] flex items-center justify-center mb-4">
                <ImagePlus size={20} />
              </div>
              <h3 className="font-bold text-[#263719]">
                Make a great first impression
              </h3>
              <p className="text-sm text-[#64734F] mt-2 leading-6">
                Add a clear profile picture and a short introduction so other
                members can recognize you easily.
              </p>
              <p className="text-xs text-[#64734F] mt-3">
                JPG, PNG or WebP · Maximum 5MB
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
