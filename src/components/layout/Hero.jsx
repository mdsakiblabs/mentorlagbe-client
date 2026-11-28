"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Search,
  Sparkles,
  Users,
} from "lucide-react";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85",
    title: "Learn together. Grow together.",
    description: "Find the right learning community.",
    label: "A community of learners",
  },
  {
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85",
    title: "Make every lesson count.",
    description: "Discover guidance that moves you forward.",
    label: "Learning without limits",
  },
  {
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=85",
    title: "Your potential has no limits.",
    description: "Take the next step towards your goals.",
    label: "Your future starts here",
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [subject, setSubject] = useState("");

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  const previousSlide = () => {
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);

    return () => clearInterval(interval);
  }, []);

  const currentSlide = slides[activeSlide];

  return (
    <section className="relative isolate overflow-hidden bg-background">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[550px] rounded-full bg-accent/15 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 -z-10 size-[450px] rounded-full bg-info/10 blur-[120px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-28">
        {/* Left Content */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE8C7] bg-[#F0F7E5] px-4 py-2 text-xs font-bold text-[#527D21]">
            <Sparkles size={14} />A smarter way to find your mentor
          </div>

          <h1 className="mt-7 max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-[-0.045em] text-brand sm:text-5xl lg:text-[64px]">
            Great learning begins with
            <span className="relative mt-2 block text-[#83B52F]">
              the right guidance.
              <span className="absolute -bottom-2 left-0 h-1.5 w-24 rounded-full bg-accent" />
            </span>
          </h1>

          <p className="mt-8 max-w-lg text-base leading-8 text-secondary sm:text-lg">
            Your goals deserve the right support. Discover passionate tutors,
            explore learning opportunities, and build a future you're proud of.
          </p>

          {/* Search Box */}
          <div className="mt-9 rounded-2xl border border-border bg-white p-2 shadow-[0_12px_40px_rgba(16,24,43,0.08)] sm:flex sm:items-center sm:gap-2">
            <div className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/30 text-brand">
                <Search size={19} />
              </div>

              <div className="min-w-0 flex-1">
                <label
                  htmlFor="hero-subject"
                  className="block text-[11px] font-bold uppercase tracking-wider text-muted"
                >
                  What do you want to learn?
                </label>
                <input
                  id="hero-subject"
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  placeholder="Try Mathematics, English..."
                  className="mt-1 w-full bg-transparent text-sm font-semibold text-brand outline-none placeholder:font-normal placeholder:text-muted"
                />
              </div>
            </div>

            <Link
              href={
                subject.trim()
                  ? `/tuitions?subject=${encodeURIComponent(subject.trim())}`
                  : "/tuitions"
              }
              className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand px-6 text-sm font-bold !text-white transition-colors hover:bg-brand-light sm:min-w-[145px]"
            >
              Explore <ArrowUpRight size={17} />
            </Link>
          </div>

          {/* CTA */}
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href="/become-a-tutor"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand transition-colors hover:text-[#83B52F]"
            >
              Become a tutor <ArrowRight size={16} />
            </Link>

            <span className="h-4 w-px bg-border" />

            <Link
              href="#how-it-works"
              className="text-sm font-medium text-secondary transition-colors hover:text-brand"
            >
              See how it works
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-border pt-7">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-xl bg-success-bg text-success">
                <CheckCircle2 size={19} />
              </div>
              <span className="text-xs font-semibold text-secondary">
                Personalized learning
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-xl bg-info-bg text-info">
                <Users size={19} />
              </div>
              <span className="text-xs font-semibold text-secondary">
                Student-first platform
              </span>
            </div>
          </div>
        </div>

        {/* Right Image Slider */}
        <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
          <div className="relative">
            {/* Main Image */}
            <div className="relative aspect-[4/4.3] overflow-hidden rounded-[30px] bg-brand shadow-[0_30px_80px_rgba(16,24,43,0.18)] sm:rounded-[36px]">
              {slides.map((slide, index) => (
                <div
                  key={slide.image}
                  className={`absolute inset-0 transition-all duration-1000 ${
                    activeSlide === index
                      ? "scale-100 opacity-100"
                      : "scale-105 opacity-0"
                  }`}
                  aria-hidden={activeSlide !== index}
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(16,24,43,0.02) 25%, rgba(16,24,43,0.82) 100%), url("${slide.image}")`,
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                  }}
                />
              ))}

              {/* Top Label */}
              <div className="absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur-xl sm:left-7 sm:top-7">
                <span className="size-2 rounded-full bg-accent" />
                {currentSlide.label}
              </div>

              {/* Bottom Image Content */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-6 text-white sm:p-9">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-accent">
                  The MentorLagbe experience
                </p>

                <h2 className="max-w-sm text-3xl font-bold leading-tight text-white sm:text-4xl">
                  {currentSlide.title}
                </h2>

                <p className="mt-3 max-w-sm text-sm leading-6 text-white/75">
                  {currentSlide.description}
                </p>

                {/* Slider Controls */}
                <div className="mt-7 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {slides.map((slide, index) => (
                      <button
                        key={slide.image}
                        type="button"
                        aria-label={`Go to slide ${index + 1}`}
                        aria-pressed={activeSlide === index}
                        onClick={() => setActiveSlide(index)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          activeSlide === index
                            ? "w-9 bg-accent"
                            : "w-4 bg-white/50 hover:bg-white"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={previousSlide}
                      aria-label="Previous slide"
                      className="flex size-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/25"
                    >
                      <ArrowLeft size={18} />
                    </button>

                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next slide"
                      className="flex size-10 items-center justify-center rounded-full bg-accent text-brand transition-colors hover:bg-accent-hover"
                    >
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Background Shape */}
          <div className="pointer-events-none absolute -right-8 -top-8 -z-10 size-32 rounded-full border-[20px] border-accent/20" />
        </div>
      </div>
    </section>
  );
}
