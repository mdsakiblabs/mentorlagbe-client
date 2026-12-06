"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Menu,
  X,
  GraduationCap,
  UserRound,
  ChevronDown,
  LayoutDashboard,
  Mail,
  Settings,
  LogOut,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

const navLinks = [
  { label: "Find Tutors", href: "/tuitions" },
  { label: "Become a Tutor", href: "/become-a-tutor" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "/pricing" },
];

const roleLabels = {
  student: "Student",
  tutor: "Tutor",
  admin: "Admin",
};

const dashboardRoutes = {
  student: "/student/dashboard",
  tutor: "/tutor/dashboard",
  admin: "/admin/dashboard",
};

export default function Navbar() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const user = session?.user;
  const userName = user?.name || "User";
  const userRole = roleLabels[user?.role] || "Member";
  const dashboardLink = dashboardRoutes[user?.role] || "/";
  const settingsLink = user?.role ? `/${user.role}/settings` : "/";

  const initials = userName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  const closeDropdown = () => setDropdownOpen(false);

  const handleSignOut = async () => {
    try {
      setLoggingOut(true);
      const { error } = await authClient.signOut();

      if (error) {
        throw new Error(error.message || "Sign out failed.");
      }

      closeDropdown();
      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Sign out error:", error);
      setLoggingOut(false);
    }
  };

  const Avatar = ({ size = "size-9" }) => (
    <div
      className={`flex ${size} shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand text-sm font-bold text-accent`}
    >
      {user?.image ? (
        <img
          src={user.image}
          alt={userName}
          className="size-full object-cover"
        />
      ) : (
        initials || <UserRound size={18} />
      )}
    </div>
  );

  const ProfileDropdown = ({ mobile = false }) => (
    <div
      className={`${
        mobile ? "w-full" : "w-64"
      } overflow-hidden rounded-xl border border-border bg-white shadow-xl`}
    >
      {/* User Information */}
      <div className="flex items-center gap-3 border-b border-border p-3">
        <Avatar size="size-10" />

        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-brand">{userName}</p>
          <p className="truncate text-xs text-secondary">{user?.email}</p>
          <span className="mt-1 inline-flex rounded-full bg-[#C7F36B]/25 px-2 py-0.5 text-[10px] font-bold text-[#648C1E]">
            {userRole}
          </span>
        </div>
      </div>

      {/* Mobile Navigation Links */}
      {mobile && (
        <div className="border-b border-border p-2">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={closeDropdown}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-secondary transition hover:bg-gray-50 hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}

      {/* Account Options */}
      <div className="p-2">
        <Link
          href={dashboardLink}
          onClick={closeDropdown}
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-brand transition hover:bg-gray-50"
        >
          <LayoutDashboard size={17} />
          Go to Dashboard
        </Link>

        <Link
          href="/profile"
          onClick={closeDropdown}
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-brand transition hover:bg-gray-50"
        >
          <UserRound size={17} />
          Profile
        </Link>

        <Link
          href={settingsLink}
          onClick={closeDropdown}
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-brand transition hover:bg-gray-50"
        >
          <Settings size={17} />
          Settings
        </Link>

        <button
          type="button"
          onClick={handleSignOut}
          disabled={loggingOut}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-60"
        >
          <LogOut size={17} />
          {loggingOut ? "Signing out..." : "Sign Out"}
        </button>
      </div>
    </div>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/90 backdrop-blur-xl">
      <nav className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-xl bg-brand text-accent">
            <GraduationCap size={21} strokeWidth={2.2} />
          </span>

          <span className="font-heading text-lg font-extrabold tracking-tight text-brand">
            Mentor<span className="text-[#8BBF35]">Lagbe</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-secondary transition-colors hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center lg:flex">
          {!isPending &&
            (user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  aria-expanded={dropdownOpen}
                  aria-label="Open profile menu"
                  className="flex items-center gap-2 rounded-full px-1.5 py-1 transition hover:bg-gray-50"
                >
                  <Avatar />

                  <div className="max-w-28 text-left">
                    <p className="truncate text-xs font-bold text-brand">
                      {userName}
                    </p>
                    <p className="text-[11px] text-secondary">{userRole}</p>
                  </div>

                  <ChevronDown
                    size={15}
                    className={`text-secondary transition-transform ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 top-full z-50 mt-2">
                    <ProfileDropdown />
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="px-3 py-2 text-sm font-semibold text-brand hover:text-[#8BBF35]"
                >
                  Log in
                </Link>

                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-bold text-brand hover:bg-accent/90"
                >
                  Get Started <ArrowUpRight size={15} />
                </Link>
              </div>
            ))}
        </div>

        {/* Mobile Actions */}
        <div className="relative lg:hidden">
          {!isPending &&
            (user ? (
              <>
                <button
                  type="button"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  aria-expanded={dropdownOpen}
                  aria-label="Open profile menu"
                  className="flex items-center gap-2 rounded-full p-1 transition hover:bg-gray-50"
                >
                  <Avatar />
                  <ChevronDown
                    size={15}
                    className={`text-secondary transition-transform ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 top-full z-50 mt-2 w-[min(20rem,calc(100vw-2.5rem))]">
                    <ProfileDropdown mobile />
                  </div>
                )}
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-brand"
                >
                  Log in
                </Link>

                <Link
                  href="/register"
                  className="flex size-9 items-center justify-center rounded-xl bg-accent text-brand"
                  aria-label="Get started"
                >
                  <ArrowUpRight size={19} />
                </Link>
              </div>
            ))}
        </div>
      </nav>
    </header>
  );
}
