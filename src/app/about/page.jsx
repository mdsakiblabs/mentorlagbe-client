import Link from "next/link";
import {
  GraduationCap,
  Target,
  Users,
  ShieldCheck,
  ArrowRight,
  BookOpen,
  HeartHandshake,
} from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "Our mission is to make quality education accessible by connecting students with the right tutors.",
  },
  {
    icon: Users,
    title: "Our Community",
    description:
      "We bring students and passionate tutors together to create meaningful learning experiences.",
  },
  {
    icon: ShieldCheck,
    title: "Our Commitment",
    description:
      "We aim to build a trusted platform where students can find reliable tutors with confidence.",
  },
];

const steps = [
  {
    number: "01",
    title: "Find Your Tutor",
    description:
      "Explore available tuition opportunities and find a tutor that matches your learning needs.",
  },
  {
    number: "02",
    title: "Connect & Apply",
    description:
      "Students can apply for tuition while tutors can discover suitable teaching opportunities.",
  },
  {
    number: "03",
    title: "Start Learning",
    description:
      "Connect with the right person and take the next step in your educational journey.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[#F7F8F4] text-[#10182B]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#10182B] px-5 py-20 text-white sm:px-8 lg:py-28">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#C7F36B]/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#C7F36B]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C7F36B]/30 bg-[#C7F36B]/10 px-4 py-2 text-sm font-semibold text-[#C7F36B]">
              <GraduationCap size={17} />
              About MentorLagbe
            </span>

            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl text-white lg:text-6xl">
              Connecting Students With
              <span className="text-[#C7F36B]"> The Right Tutors.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
              MentorLagbe is a platform designed to make finding the right tutor
              and discovering teaching opportunities easier. We believe that the
              right guidance can make a real difference in every student's
              educational journey.
            </p>

            <Link
              href="/tuitions"
              className="mt-9 inline-flex items-center gap-2 rounded-xl bg-[#C7F36B] !text-gray-900 px-6 py-3.5 font-bold  transition hover:bg-white"
            >
              Explore Tuitions
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#789A2E]">
              Who We Are
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
              Education becomes better when the right people connect.
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Finding a suitable tutor or a good teaching opportunity should not
              be complicated. MentorLagbe brings both sides together through a
              simple and accessible platform.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Whether you are a student looking for academic support or a tutor
              searching for your next opportunity, MentorLagbe helps make that
              connection easier.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
            <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C7F36B]/25 text-[#10182B]">
              <BookOpen size={28} />
            </div>

            <h3 className="text-2xl font-bold">Learning Without Barriers</h3>

            <p className="mt-4 leading-8 text-gray-600">
              We want to simplify the way students and tutors discover each
              other. Our goal is to create an environment where finding
              educational opportunities feels straightforward and reliable.
            </p>

            <div className="mt-8 flex items-center gap-3 border-t border-gray-100 pt-6">
              <HeartHandshake className="text-[#789A2E]" size={25} />
              <span className="font-semibold">
                Better connections. Better learning.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#789A2E]">
              What Drives Us
            </span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Our Purpose & Values
            </h2>
            <p className="mt-4 leading-7 text-gray-500">
              Everything we do is guided by our commitment to making educational
              connections easier and more meaningful.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {values.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-gray-100 bg-[#F7F8F4] p-8 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#C7F36B]/30 text-[#10182B]">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-4 leading-7 text-gray-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#789A2E]">
              Simple Process
            </span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              How MentorLagbe Works
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-gray-200 bg-white p-8"
              >
                <span className="text-4xl font-black text-[#C7F36B]">
                  {step.number}
                </span>
                <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 leading-7 text-gray-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20 sm:px-8 lg:pb-24">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#10182B] px-6 py-14 text-center text-white sm:px-12 lg:py-16">
          <h2 className="text-3xl !text-white font-extrabold sm:text-4xl">
            Ready to Find Your Next Opportunity?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/60">
            Join MentorLagbe and take the next step toward better learning and
            teaching opportunities.
          </p>

          <Link
            href="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#C7F36B] px-7 py-3.5 font-bold !text-[#10182B] transition hover:bg-white"
          >
            Get Started
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
