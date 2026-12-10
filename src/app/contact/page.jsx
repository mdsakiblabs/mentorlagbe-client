"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageCircle, Clock } from "lucide-react";
import toast from "react-hot-toast";

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    value: "mdsakibhasanankon@gmail.com",
    description: "Send us an email anytime.",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "+880 1953604890",
    description: "We're happy to hear from you.",
  },
  {
    icon: MapPin,
    title: "Our Location",
    value: "Bangladesh",
    description: "Connecting students across the country.",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.error("Contact form submission is not available yet.");
  };

  return (
    <main className="bg-[#F7F8F4] text-[#10182B]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#10182B] px-5 py-20 text-center text-white sm:px-8 lg:py-24">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#C7F36B]/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#C7F36B]/10 blur-3xl" />

        <div className="relative mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C7F36B]/30 bg-[#C7F36B]/10 px-4 py-2 text-sm font-semibold text-[#C7F36B]">
            <MessageCircle size={16} />
            Get In Touch
          </span>

          <h1 className="mt-6 text-4xl font-extrabold sm:text-5xl lg:text-6xl text-white">
            We'd Love to <span className="text-[#C7F36B]">Hear From You.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/65 sm:text-lg">
            Have a question, suggestion, or need assistance? Our team is here to
            help you with your MentorLagbe experience.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Contact Information */}
          <div>
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#789A2E]">
              Contact Information
            </span>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Let's Start a Conversation
            </h2>

            <p className="mt-5 leading-8 text-gray-500">
              Whether you're a student, tutor, or simply interested in
              MentorLagbe, feel free to reach out. We appreciate your feedback
              and questions.
            </p>

            <div className="mt-10 space-y-5">
              {contactInfo.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-6"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C7F36B]/25 text-[#10182B]">
                      <Icon size={22} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-bold">{item.title}</h3>
                      <p className="mt-1 break-words font-semibold text-[#789A2E]">
                        {item.value}
                      </p>
                      <p className="mt-1 text-sm text-gray-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex items-center gap-3 rounded-2xl bg-[#10182B] p-5 text-white">
              <Clock className="shrink-0 text-[#C7F36B]" size={24} />
              <div>
                <h3 className="font-semibold text-white">We're Here to Help</h3>
                <p className="mt-1 text-sm text-white/55">
                  Send us your message and we'll get back to you.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-9 lg:p-10">
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Send Us a Message
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Fill out the form below and let us know how we can help.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-gray-200 bg-[#F7F8F4] px-4 py-3 outline-none transition placeholder:text-gray-400 focus:border-[#A7D34E] focus:ring-2 focus:ring-[#C7F36B]/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-200 bg-[#F7F8F4] px-4 py-3 outline-none transition placeholder:text-gray-400 focus:border-[#A7D34E] focus:ring-2 focus:ring-[#C7F36B]/30"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this regarding?"
                  className="w-full rounded-xl border border-gray-200 bg-[#F7F8F4] px-4 py-3 outline-none transition placeholder:text-gray-400 focus:border-[#A7D34E] focus:ring-2 focus:ring-[#C7F36B]/30"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-xl border border-gray-200 bg-[#F7F8F4] px-4 py-3 outline-none transition placeholder:text-gray-400 focus:border-[#A7D34E] focus:ring-2 focus:ring-[#C7F36B]/30"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#10182B] px-6 py-4 font-bold text-white transition hover:bg-[#1B2945]"
              >
                Send Message
                <Send size={18} className="text-[#C7F36B]" />
              </button>

              <p className="text-center text-xs text-gray-400">
                Your information will be handled with care.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
