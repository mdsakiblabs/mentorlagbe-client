"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  GraduationCap,
  Users,
  CreditCard,
  BookOpen,
  MessageCircle,
  Search,
  ArrowRight,
  Mail,
  ShieldCheck,
} from "lucide-react";

const faqCategories = [
  {
    id: "general",
    label: "General",
    icon: BookOpen,
    questions: [
      {
        question: "What is MentorLagbe?",
        answer:
          "MentorLagbe is an online platform that connects students looking for tutors with tutors searching for teaching opportunities.",
      },
      {
        question: "Is MentorLagbe free to use?",
        answer:
          "You can create an account and explore the platform. Some advanced features may require a Pro subscription.",
      },
      {
        question: "How do I create an account?",
        answer:
          "Click the Sign Up button, provide the required information, choose your role, and complete the registration process. You can also use available social login options.",
      },
      {
        question: "Can I use MentorLagbe on mobile?",
        answer:
          "Yes. MentorLagbe is designed to work on mobile phones, tablets, laptops, and desktop devices.",
      },
    ],
  },
  {
    id: "student",
    label: "For Students",
    icon: GraduationCap,
    questions: [
      {
        question: "How can I find a tutor?",
        answer:
          "Browse the available tuition posts, review their details, and find an opportunity that matches your academic requirements.",
      },
      {
        question: "How do I apply for a tuition?",
        answer:
          "Log in with your student account, open a tuition post, and submit your application using the Apply option.",
      },
      {
        question: "Can I apply for multiple tuitions?",
        answer:
          "Yes. You can apply for different tuition opportunities, but you cannot submit duplicate applications for the same tuition.",
      },
      {
        question: "How can I check my application status?",
        answer:
          "Visit your dashboard or applications section to review the status of your submitted applications.",
      },
    ],
  },
  {
    id: "tutor",
    label: "For Tutors",
    icon: Users,
    questions: [
      {
        question: "How can I post a tuition?",
        answer:
          "Register or log in using your tutor account, navigate to the tuition posting section, and submit the required information.",
      },
      {
        question: "Why is my tuition post pending?",
        answer:
          "New tuition posts may require administrator approval before becoming publicly available on the platform.",
      },
      {
        question: "How can I manage applications?",
        answer:
          "You can review applications for your tuition posts from your tutor dashboard and take action on suitable applicants.",
      },
      {
        question: "What happens when a student applies?",
        answer:
          "You can review the student's application and accept a suitable applicant through the available application management options.",
      },
    ],
  },
  {
    id: "payment",
    label: "Plans & Payment",
    icon: CreditCard,
    questions: [
      {
        question: "What is the Pro plan?",
        answer:
          "The Pro plan provides access to additional platform features. Available features and subscription details are displayed in the upgrade section.",
      },
      {
        question: "How can I upgrade to Pro?",
        answer:
          "Open the upgrade section from your account, select the Pro plan, and follow the available checkout process.",
      },
      {
        question: "Is payment information secure?",
        answer:
          "Payments are processed through the configured payment provider. Always verify that you are using the official checkout process.",
      },
    ],
  },
];

export default function HelpPage() {
  const [activeCategory, setActiveCategory] = useState("general");
  const [openQuestion, setOpenQuestion] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const selectedCategory = faqCategories.find(
    (category) => category.id === activeCategory,
  );

  const filteredQuestions = selectedCategory.questions.filter((item) => {
    const searchText = searchQuery.toLowerCase();

    return (
      item.question.toLowerCase().includes(searchText) ||
      item.answer.toLowerCase().includes(searchText)
    );
  });

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    setOpenQuestion(null);
    setSearchQuery("");
  };

  return (
    <main className="min-h-screen bg-[#F7F8F4] text-[#10182B]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#10182B] px-5 py-20 text-center text-white sm:px-8 lg:py-24">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#C7F36B]/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#C7F36B]/10 blur-3xl" />

        <div className="relative mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C7F36B]/30 bg-[#C7F36B]/10 px-4 py-2 text-sm font-semibold text-[#C7F36B]">
            <MessageCircle size={16} />
            Help & Support
          </span>

          <h1 className="mt-6 text-4xl font-extrabold sm:text-5xl lg:text-6xl text-white">
            How Can We <span className="text-[#C7F36B]">Help You?</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/65 sm:text-lg">
            Find answers to common questions about your account, tuition
            applications, teaching opportunities, and payments.
          </p>

          <div className="mx-auto mt-9 flex max-w-xl items-center gap-3 rounded-xl border border-white/10 bg-white/10 px-4 py-3.5 backdrop-blur-sm">
            <Search className="shrink-0 text-[#C7F36B]" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions..."
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/45"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#789A2E]">
              Knowledge Base
            </span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-gray-500">
              Choose a category to find the answers you need.
            </p>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-[280px_1fr] lg:gap-12">
            {/* Categories */}
            <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h3 className="mb-4 px-3 text-sm font-bold uppercase tracking-wider text-gray-400">
                Categories
              </h3>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-1">
                {faqCategories.map((category) => {
                  const Icon = category.icon;
                  const isActive = activeCategory === category.id;

                  return (
                    <button
                      key={category.id}
                      onClick={() => handleCategoryChange(category.id)}
                      className={`flex items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${
                        isActive
                          ? "bg-[#10182B] text-[#C7F36B]"
                          : "text-gray-500 hover:bg-[#F7F8F4] hover:text-[#10182B]"
                      }`}
                    >
                      <Icon size={19} />
                      {category.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Questions */}
            <div>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C7F36B]/30">
                  {selectedCategory && <selectedCategory.icon size={22} />}
                </div>

                <div>
                  <h3 className="text-xl font-bold">
                    {selectedCategory.label}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {filteredQuestions.length} questions found
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {filteredQuestions.map((item, index) => {
                  const isOpen = openQuestion === item.question;

                  return (
                    <div
                      key={item.question}
                      className={`overflow-hidden rounded-2xl border bg-white transition ${
                        isOpen
                          ? "border-[#C7F36B] shadow-md"
                          : "border-gray-100 shadow-sm"
                      }`}
                    >
                      <button
                        onClick={() =>
                          setOpenQuestion(isOpen ? null : item.question)
                        }
                        className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                      >
                        <span className="flex items-center gap-3 font-semibold">
                          <span className="text-sm font-bold text-[#789A2E]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {item.question}
                        </span>

                        <ChevronDown
                          size={20}
                          className={`shrink-0 text-gray-400 transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-[#789A2E]" : ""
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="border-t border-gray-100 px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                          <p className="pl-8 text-sm leading-7 text-gray-500">
                            {item.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}

                {filteredQuestions.length === 0 && (
                  <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center">
                    <Search className="mx-auto text-gray-300" size={35} />
                    <h3 className="mt-4 font-bold">No questions found</h3>
                    <p className="mt-2 text-sm text-gray-400">
                      Try another search term or select a different category.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support CTA */}
      <section className="px-5 pb-20 sm:px-8 lg:pb-24">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#10182B] px-6 py-14 text-center text-white sm:px-12 lg:py-16">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C7F36B]/15 text-[#C7F36B]">
            <ShieldCheck size={28} />
          </div>

          <h2 className="mt-6 text-3xl font-extrabold sm:text-4xl text-white">
            Still Need Help?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-white/60">
            Can't find what you're looking for? Get in touch with us and we'll
            be happy to help.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#C7F36B] px-7 py-3.5 font-bold !text-[#10182B] transition hover:bg-white"
          >
            Contact Support
            <ArrowRight size={18} />
          </Link>

          <p className="mt-5 flex items-center justify-center gap-2 text-sm text-white/45">
            <Mail size={15} />
            We're always happy to hear from you.
          </p>
        </div>
      </section>
    </main>
  );
}
