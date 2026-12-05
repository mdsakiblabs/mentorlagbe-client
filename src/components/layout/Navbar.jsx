"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, GraduationCap } from "lucide-react";
import { authClient } from "@/lib/auth-client";

import Button from "@/components/ui/Button";

const navLinks = [
  { label: "Find Tutors", href: "/tuitions" },
  { label: "Become a Tutor", href: "/become-a-tutor" },
  { label: "How It Works", href: "#how-it-works" },
];

const dashboardRoutes = {
  student: "/student/dashboard",
  tutor: "/tutor/dashboard",
  admin: "/admin/dashboard",
};

export default function Navbar() {
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;
  const dashboardLink = dashboardRoutes[user?.role];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex size-10 items-center justify-center rounded-xl bg-brand text-accent">
            <GraduationCap size={23} strokeWidth={2.2} />
          </span>

          <span className="font-heading text-xl font-extrabold tracking-tight text-brand">
            Mentor<span className="text-[#8BBF35]">Lagbe</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 lg:flex">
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
        <div className="hidden items-center gap-3 sm:flex">
          {!isPending && (
            <>
              {user ? (
                dashboardLink && (
                  <Link
                    href={dashboardLink}
                    className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold !text-white transition hover:bg-brand/90"
                  >
                   Go To Dashboard
                  </Link>
                )
              ) : (
                <>
                  <Link
                    href="/login"
                    className="px-3 py-2 text-sm font-semibold text-brand transition-colors hover:text-[#8BBF35]"
                  >
                    Log in
                  </Link>

                  <Button variant="accent" size="md" className="rounded-full">
                    <Link href="/register" className="flex items-center gap-2">
                      Get Started <ArrowUpRight size={16} />
                    </Link>
                  </Button>
                </>
              )}
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label="Open navigation menu"
          className="flex size-10 items-center justify-center rounded-xl border border-border text-brand sm:hidden"
        >
          <Menu size={21} />
        </button>
      </nav>
    </header>
  );
}
