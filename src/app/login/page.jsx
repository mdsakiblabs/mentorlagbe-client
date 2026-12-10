"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import {
  GraduationCap,
  Eye,
  EyeOff,
  ArrowRight,
  LogIn,
  ShieldCheck,
  Globe,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGoogleSignIn = async () => {
    setError("");

    try {
      setLoading(true);

      const { error: authError } = await authClient.signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}/auth/callback`,
      });

      if (authError) {
        throw new Error(authError.message || "Google sign-in failed.");
      }
    } catch (err) {
      setError(err.message || "Google sign-in failed.");
      setLoading(false);
    }
  };

  const handleGitHubSignIn = async () => {
    setError("");

    try {
      setLoading(true);

      const { error: authError } = await authClient.signIn.social({
        provider: "github",
        callbackURL: `${window.location.origin}/auth/callback`,
      });

      if (authError) {
        throw new Error(authError.message || "GitHub sign-in failed.");
      }
    } catch (err) {
      setError(err.message || "GitHub sign-in failed.");
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const { data, error: authError } = await authClient.signIn.email({
        email: email.trim(),
        password,
      });

      if (authError) {
        throw new Error(authError.message || "Login failed.");
      }

      if (!data?.user) {
        throw new Error("Unable to retrieve account information.");
      }

      const role = data.user.role;

      const dashboardRoutes = {
        admin: "/admin/dashboard",
        tutor: "/tutor/dashboard",
        student: "/student/dashboard",
      };

      const destination = dashboardRoutes[role];

      if (!destination) {
        throw new Error("Your account has an invalid role.");
      }

      router.replace(destination);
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
              Welcome Back
            </span>

            <h1 className="text-4xl xl:text-5xl font-bold leading-tight mt-5 text-white">
              Your journey
              <br />
              continues here.
            </h1>

            <p className="text-gray-300 leading-7 mt-6 max-w-md">
              Sign in to connect with learners, discover teaching opportunities
              and manage your MentorLagbe account.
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
              Welcome back
            </p>

            <h2 className="text-3xl font-bold text-[#10182B]">
              Sign in to your account
            </h2>

            <p className="text-gray-500 mt-2">
              Enter your credentials to continue.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-[#10182B] mb-2"
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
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
              {loading ? "Signing in..." : "Sign In"}
              {!loading && <ArrowRight size={19} />}
            </button>
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 border border-gray-200 text-[#10182B] font-semibold py-3 rounded-xl hover:bg-gray-50 transition disabled:opacity-60"
            >
              <Globe size={19} />
              Continue with Google
            </button>

            <button
              type="button"
              onClick={handleGitHubSignIn}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 border border-gray-200 text-[#10182B] font-semibold py-3 rounded-xl hover:bg-gray-50 transition disabled:opacity-60"
            >
              <Globe size={19} />
              Continue with GitHub
            </button>
          </form>

          <div className="flex items-center gap-2 justify-center mt-7 text-sm text-gray-500">
            <ShieldCheck size={17} />
            <span>Secure access for Student, Tutor and Admin</span>
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="font-bold text-[#10182B] hover:text-[#83A92C] transition"
            >
              Create account
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
