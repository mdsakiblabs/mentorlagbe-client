import Link from "next/link";
import { GraduationCap, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

const footerLinks = {
  Platform: [
    { label: "Find a Tutor", href: "/tuitions" },
    { label: "Become a Tutor", href: "/become-a-tutor" },
    { label: "How It Works", href: "/#how-it-works" },
  ],
  Resources: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Help Center", href: "/help" },
  ],
};

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/ankon.chowdhury.566477",
    icon: FaFacebookF,
    color: "hover:bg-[#1877F2]",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/sakib_hasan_ankon/",
    icon: FaInstagram,
    color: "hover:bg-[#E4405F]",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: FaLinkedinIn,
    color: "hover:bg-[#0A66C2]",
  },
  {
    name: "GitHub",
    href: "https://github.com/mdsakiblabs",
    icon: FaGithub,
    color: "hover:bg-[#333333]",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#10182B] text-white">
      <div className="mx-auto max-w-7xl px-5 pt-14 pb-7 sm:px-8 md:pt-20">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-[1.5fr_1fr_1fr_1.2fr_1fr] lg:gap-10">
          {/* Brand */}
          <div className="flex flex-col items-center sm:items-start">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex size-11 items-center justify-center rounded-xl bg-[#C7F36B] text-[#10182B]">
                <GraduationCap size={24} />
              </span>

              <span className="text-xl font-extrabold tracking-tight">
                Mentor<span className="text-[#C7F36B]">Lagbe</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
              Connecting ambitious students with passionate tutors. Find the
              right guidance and take the next step in your learning journey.
            </p>

            <p className="mt-5 text-sm font-semibold tracking-wide text-[#C7F36B]">
              Learn. Grow. Succeed.
            </p>
          </div>

          {/* Navigation */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-sm font-bold tracking-wide text-white">
                {heading}
              </h3>

              <ul className="mt-5 space-y-4">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-sm text-white/55 transition hover:text-[#C7F36B]"
                    >
                      {link.label}
                      <ArrowUpRight
                        size={13}
                        className="opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold tracking-wide text-white">
              Get in Touch
            </h3>

            <div className="mt-5 flex flex-col items-center gap-4 text-sm text-white/55 sm:items-start">
              <div className="flex items-center gap-3">
                <Mail size={17} className="shrink-0 text-[#C7F36B]" />
                <span>mdsakibhasanankon@gmail.com</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={17} className="shrink-0 text-[#C7F36B]" />
                <span>Contact support for assistance</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={17} className="shrink-0 text-[#C7F36B]" />
                <span>Bangladesh</span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="flex flex-col items-center sm:items-start">
            <h3 className="text-sm font-bold tracking-wide text-white">
              Follow Us
            </h3>

            <p className="mt-5 max-w-[220px] text-sm leading-6 text-white/50">
              Stay connected with us on social media.
            </p>

            <div className="mt-5 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className={`flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:text-white ${social.color}`}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center gap-5 pt-7 text-center text-xs text-white/40 lg:flex-row lg:justify-between">
          <p>© {new Date().getFullYear()} MentorLagbe. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition hover:text-[#C7F36B]">
              Privacy Policy
            </Link>

            <Link href="/terms" className="transition hover:text-[#C7F36B]">
              Terms of Service
            </Link>
          </div>

          <div className="font-medium text-white/55 ">
            Made for better learning.
            <div className="pt-2">
              Developed By{" "}
              <span className="text-[#C7F36B]"> Md.Sakib Hasan</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
