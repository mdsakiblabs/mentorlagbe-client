import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Users,
  Target,
  BadgeCheck,
  UserRoundCheck,
  Search,
  ClipboardCheck,
  Rocket,
  Lightbulb,
  Clock,
  Check,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const benefits = [
  {
    icon: Target,
    title: "Find Teaching Opportunities",
    description:
      "Explore tuition opportunities and find students who match your teaching interests.",
  },
  {
    icon: Clock,
    title: "Manage Your Time",
    description:
      "Take control of your teaching journey and manage your tuition activities conveniently.",
  },
  {
    icon: Users,
    title: "Connect With Students",
    description:
      "Build meaningful connections with students and help them achieve their academic goals.",
  },
  {
    icon: ShieldCheck,
    title: "Dedicated Dashboard",
    description:
      "Manage your tuition posts, applications and account activities from one place.",
  },
];

const steps = [
  {
    number: "01",
    icon: UserRoundCheck,
    title: "Create Your Account",
    description:
      "Register on MentorLagbe and choose Tutor as your account role.",
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "Complete Your Profile",
    description:
      "Add your educational background, subjects and other relevant information.",
  },
  {
    number: "03",
    icon: Search,
    title: "Explore Opportunities",
    description:
      "Discover tuition opportunities and manage your teaching activities.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Start Your Journey",
    description:
      "Connect with students and take the next step in your teaching career.",
  },
];

const requirements = [
  "A genuine interest in teaching and helping students.",
  "Good knowledge of the subjects you want to teach.",
  "A complete and accurate tutor profile.",
  "Clear communication and a responsible attitude.",
];

const faqs = [
  {
    question: "How do I become a tutor on MentorLagbe?",
    answer:
      "Create an account through our registration page and select Tutor as your role. Then complete your profile to get started.",
  },
  {
    question: "Do I need a separate tutor account?",
    answer:
      "No. You can create either a Student or Tutor account from the same registration page.",
  },
  {
    question: "Can I manage my tuition activities?",
    answer:
      "Yes. Your dedicated Tutor Dashboard lets you manage your tuition posts and application-related activities.",
  },
  {
    question: "Do I need to be an experienced teacher?",
    answer:
      "Not necessarily. What matters is your subject knowledge, willingness to teach and ability to communicate responsibly.",
  },
];

export default function BecomeATutorPage() {
  return (
    <main className="overflow-hidden bg-[#F7F8F4] text-[#10182B] ">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#10182B] px-5 py-20 text-white sm:py-28">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#C7F36B]/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C7F36B]/25 bg-[#C7F36B]/10 px-4 py-2 text-xs font-bold tracking-wider text-[#C7F36B]">
              <Sparkles size={14} />
              TEACH. INSPIRE. GROW.
            </div>

            <h1 className="mt-7 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl !text-white">
              Your Knowledge
              <span className="block text-[#C7F36B]">Can Change Lives.</span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-8 text-gray-300 sm:text-base">
              Turn your passion for teaching into meaningful opportunities. Join
              MentorLagbe, connect with students and make a difference through
              education.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C7F36B] px-6 py-4 text-sm font-extrabold !text-gray-900 transition hover:bg-[#b8e45b]"
              >
                Become a Tutor
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/tuitions"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Explore Tuitions
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs text-gray-300">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#C7F36B]" />
                Easy registration
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#C7F36B]" />
                Dedicated tutor dashboard
              </span>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-8 rounded-full bg-[#C7F36B]/10 blur-3xl" />

            <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-sm sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-400">
                    YOUR NEXT CHAPTER
                  </p>
                  <h3 className="mt-2 text-xl font-bold !text-white">
                    Become an Educator
                  </h3>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C7F36B] text-[#10182B]">
                  <GraduationCap size={26} />
                </div>
              </div>

              <div className="my-7 rounded-2xl bg-[#C7F36B] p-6 text-[#10182B]">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#10182B]/10">
                    <BookOpen size={23} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold opacity-70">
                      YOUR KNOWLEDGE
                    </p>
                    <p className="font-extrabold">Their Opportunity</p>
                  </div>
                </div>

                <p className="mt-5 text-2xl font-black leading-tight">
                  Teach with purpose.
                  <br />
                  Grow with confidence.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  ["Create your tutor profile", "01"],
                  ["Explore teaching opportunities", "02"],
                  ["Manage your activities", "03"],
                ].map(([label, number]) => (
                  <div
                    key={number}
                    className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <span className="text-sm font-black text-[#C7F36B]">
                      {number}
                    </span>
                    <span className="text-sm font-medium text-gray-200">
                      {label}
                    </span>
                    <CheckCircle2
                      size={17}
                      className="ml-auto text-[#C7F36B]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#819C43]">
              WHY MENTORLAGBE
            </span>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              More Than Just Teaching
            </h2>
            <p className="mt-4 text-sm leading-7 text-gray-500 sm:text-base">
              A platform designed to help you organize your teaching journey and
              connect with the right opportunities.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C7F36B] hover:shadow-xl hover:shadow-[#10182B]/5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C7F36B]/20 text-[#657F2F] transition group-hover:bg-[#C7F36B]">
                    <Icon size={23} />
                  </div>

                  <p className="mt-5 text-xs font-bold text-gray-300">
                    0{index + 1}
                  </p>
                  <h3 className="mt-2 text-lg font-extrabold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-gray-200 bg-white px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#819C43]">
              GET STARTED
            </span>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              Four Steps to Begin
            </h2>
            <p className="mt-4 text-sm leading-7 text-gray-500">
              Starting your journey as a MentorLagbe tutor is simple.
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div key={step.number} className="relative">
                  {index !== steps.length - 1 && (
                    <div className="absolute left-14 top-7 hidden h-px w-[calc(100%-2rem)] bg-gray-200 lg:block" />
                  )}

                  <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10182B] text-[#C7F36B]">
                    <Icon size={24} />
                  </div>

                  <p className="mt-6 text-xs font-black tracking-widest text-[#819C43]">
                    STEP {step.number}
                  </p>
                  <h3 className="mt-2 text-lg font-extrabold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="px-5 py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#819C43]">
              BEFORE YOU BEGIN
            </span>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              What Makes a Great Tutor?
            </h2>
            <p className="mt-5 text-sm leading-8 text-gray-500">
              Great teaching starts with knowledge, dedication and a genuine
              willingness to help others learn. Bring your strengths and passion
              to MentorLagbe.
            </p>

            <ul className="mt-8 space-y-5">
              {requirements.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C7F36B]/25 text-[#657F2F]">
                    <Check size={15} />
                  </div>
                  <span className="text-sm leading-6 text-gray-600">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-[#10182B] p-8 text-white sm:p-10">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#C7F36B]/10 blur-3xl" />

            <div className="relative">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C7F36B] text-[#10182B]">
                <Lightbulb size={27} />
              </div>

              <h3 className="mt-7 text-2xl font-black sm:text-3xl !text-white">
                Every Great Tutor Starts Somewhere.
              </h3>

              <p className="mt-5 text-sm leading-8 text-gray-300">
                You don't need to have everything figured out from day one.
                Start with what you know, build your profile and take your first
                step towards becoming a better educator.
              </p>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                <div className="flex items-center gap-3">
                  <GraduationCap className="text-[#C7F36B]" size={22} />
                  <p className="text-sm font-bold">Your journey starts here.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-gray-200 bg-white px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#819C43]">
              GOT QUESTIONS?
            </span>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-gray-200 bg-[#F7F8F4] p-5 open:border-[#C7F36B] sm:p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold">
                  {faq.question}
                  <span className="text-xl text-[#819C43] transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 border-t border-gray-200 pt-4 text-sm leading-7 text-gray-500">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-5 pb-20">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#10182B] px-6 py-16 text-center text-white sm:px-12">
          <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-[#C7F36B]/10 blur-3xl" />
          <div className="absolute -bottom-32 -right-20 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C7F36B] text-[#10182B]">
              <GraduationCap size={28} />
            </div>

            <h2 className="mt-7 text-3xl font-black sm:text-4xl !text-white">
              Ready to Make an Impact?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-300">
              Your knowledge has value. Join MentorLagbe and start sharing it
              with students who need your guidance.
            </p>

            <Link
              href="/register"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#C7F36B] px-7 py-4 text-sm font-extrabold !text-gray-900 transition hover:bg-[#b8e45b]"
            >
              Start Your Tutor Journey
              <ArrowRight size={18} />
            </Link>

            <p className="mt-5 text-xs text-gray-400">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-bold text-[#C7F36B] hover:underline"
              >
                Log in
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
