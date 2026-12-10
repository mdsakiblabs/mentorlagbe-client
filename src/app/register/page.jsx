"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import {
  GraduationCap,
  UserRound,
  Eye,
  EyeOff,
  ArrowRight,
  BookOpen,
  Globe,
} from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleGoogleSignUp = async () => {
    setError("");

    try {
      setLoading(true);

      await authClient.signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}/auth/callback`,
        additionalData: {
          role: formData.role,
        },
      });
    } catch (err) {
      setError(err.message || "Google sign-up failed.");
      setLoading(false);
    }
  };

  const handleGitHubSignUp = async () => {
    setError("");

    try {
      setLoading(true);

      await authClient.signIn.social({
        provider: "github",
        callbackURL: `${window.location.origin}/auth/callback`,
        additionalData: {
          role: formData.role,
        },
      });
    } catch (err) {
      setError(err.message || "GitHub sign-up failed.");
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      const { data, error: authError } = await authClient.signUp.email({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        role: formData.role,
      });

      if (authError) {
        throw new Error(authError.message || "Registration failed.");
      }

      if (!data) {
        throw new Error("Registration failed. Please try again.");
      }

      router.push("/");
      router.refresh();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F8F4] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-xl shadow-[#10182B]/5">
        <section className="hidden lg:flex flex-col justify-between bg-[#10182B] p-12 text-white">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-[#C7F36B] flex items-center justify-center">
              <GraduationCap className="text-[#10182B]" size={25} />
            </div>
            <span className="text-2xl font-bold">
              Mentor<span className="text-[#C7F36B]">Lagbe</span>
            </span>
          </Link>

          <div>
            <span className="text-[#C7F36B] text-sm font-bold tracking-widest uppercase">
              Start your journey
            </span>

            <h1 className="text-4xl xl:text-5xl font-bold leading-tight mt-5 text-white">
              Better learning.
              <br />
              Better teaching.
              <br />
              Better future.
            </h1>

            <p className="text-gray-300 leading-7 mt-6 max-w-md">
              Join MentorLagbe and connect with the right people to make
              learning and teaching more meaningful.
            </p>
          </div>

          <p className="text-sm text-gray-400">Learn. Grow. Succeed.</p>
        </section>

        <section className="p-6 sm:p-10 lg:p-12">
          <Link href="/" className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-xl bg-[#C7F36B] flex items-center justify-center">
              <GraduationCap className="text-[#10182B]" size={22} />
            </div>
            <span className="text-xl font-bold text-[#10182B]">
              Mentor<span className="text-[#83A92C]">Lagbe</span>
            </span>
          </Link>

          <div className="mb-8">
            <p className="text-sm font-bold text-[#83A92C] uppercase tracking-wider mb-2">
              Create your account
            </p>

            <h2 className="text-3xl font-bold text-[#10182B]">
              Join MentorLagbe
            </h2>

            <p className="text-gray-500 mt-2">
              Create an account to get started.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-[#10182B] mb-2">
                I want to join as
              </label>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, role: "student" }))
                  }
                  className={`flex items-center justify-center gap-2 p-3 rounded-xl border-2 font-semibold transition ${
                    formData.role === "student"
                      ? "border-[#10182B] bg-[#10182B] text-white"
                      : "border-gray-200 text-gray-600 hover:border-gray-400"
                  }`}
                >
                  <BookOpen size={18} />
                  Student
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, role: "tutor" }))
                  }
                  className={`flex items-center justify-center gap-2 p-3 rounded-xl border-2 font-semibold transition ${
                    formData.role === "tutor"
                      ? "border-[#10182B] bg-[#10182B] text-white"
                      : "border-gray-200 text-gray-600 hover:border-gray-400"
                  }`}
                >
                  <UserRound size={18} />
                  Tutor
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="name"
                className="block text-sm font-semibold text-[#10182B] mb-2"
              >
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                autoComplete="name"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#10182B] focus:ring-2 focus:ring-[#10182B]/10 transition"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-[#10182B] mb-2"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#10182B] focus:ring-2 focus:ring-[#10182B]/10 transition"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-[#10182B] mb-2"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-12 outline-none focus:border-[#10182B] focus:ring-2 focus:ring-[#10182B]/10 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#10182B]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-semibold text-[#10182B] mb-2"
              >
                Confirm Password
              </label>

              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  autoComplete="new-password"
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-12 outline-none focus:border-[#10182B] focus:ring-2 focus:ring-[#10182B]/10 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#10182B]"
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl p-3"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#C7F36B] text-[#10182B] font-bold py-3.5 rounded-xl hover:bg-[#b8e45b] transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Creating account..." : "Create Account"}
              {!loading && <ArrowRight size={19} />}
            </button>

            <button
              type="button"
              onClick={handleGoogleSignUp}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 border border-gray-200 text-[#10182B] font-semibold py-3 rounded-xl hover:bg-gray-50 transition disabled:opacity-60"
            >
              <Globe size={19} />
              Continue with Google
            </button>

            <button
              type="button"
              onClick={handleGitHubSignUp}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 border border-gray-200 text-[#10182B] font-semibold py-3 rounded-xl hover:bg-gray-50 transition disabled:opacity-60"
            >
              <Globe size={19} />
              Continue with GitHub
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-7">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-bold text-[#10182B] hover:text-[#83A92C] transition"
            >
              Sign in
            </Link>
          </p>

          <p className="text-xs text-center text-gray-400 mt-5 leading-5">
            By creating an account, you agree to MentorLagbe's Terms of Service
            and Privacy Policy.
          </p>
        </section>
      </div>
    </main>
  );
}
