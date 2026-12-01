"use client";

import React, { forwardRef, useState } from "react";
import {
  Star,
  ChevronDown,
  Send,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Quote,
} from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Ankit Raj",
    outcome: "Placed as Software Engineer",
    track: "BCA + Full Stack Cohort",
    quote:
      "The daily lab hours and mock technical interviews gave me the confidence to crack campus placements in my final semester.",
  },
  {
    name: "Priya Kumari",
    outcome: "Business Analyst · FinTech",
    track: "Data Analytics Program",
    quote:
      "Building real Power BI dashboards and SQL case studies with 1:1 mentor feedback made all the difference during my interviews.",
  },
  {
    name: "Saurabh Mishra",
    outcome: "Top Percentile Qualifier",
    track: "JEE Target Batch",
    quote:
      "Weekly CBT diagnostics and small-batch doubt clinics helped me fix my weak topics systematically without feeling overwhelmed.",
  },
];

const FAQS = [
  {
    q: "Who can enroll in the live cohort and degree programs?",
    a: "Students after 10+2 can apply for our 3-year BCA and BBA degree tracks or NEET/JEE batches, while graduates and working professionals can join our career cohorts in Full Stack, Data Analytics, and Digital Growth.",
  },
  {
    q: "How does the 1:15 mentorship and placement support work?",
    a: "Every cohort is capped into small mentor pods so you receive weekly progress reviews, hands-on lab feedback, resume workshops, mock interviews, and access to our 350+ hiring partner network.",
  },
  {
    q: "Can I attend a free demo session before enrolling?",
    a: "Yes! Fill out the quick counseling form on this page to reserve a seat in our upcoming live demo class and get a personalized career roadmap.",
  },
  {
    q: "Are scholarships or flexible fee plans available?",
    a: "Yes, merit-based scholarships (VSAT) and flexible installment options are available for eligible applicants across both degree and certification tracks.",
  },
];

const TestimonialsFaqEnquirySection = forwardRef(function TestimonialsFaqEnquirySection(
  {
    displayBrand,
    settings,
    formData,
    submitting,
    onInputChange,
    onSubmit,
  },
  ref
) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* 1. Learner Testimonials */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-3">
              Alumni Outcomes
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Stories of Transformation at {displayBrand}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]"
                        />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-slate-300" />
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/80">
                  <p className="font-[family-name:var(--font-display)] font-bold text-sm text-[#0F172A]">
                    {item.name}
                  </p>
                  <p className="text-xs font-semibold text-[#10B981] mt-0.5">
                    {item.outcome}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{item.track}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. FAQ + Career Counseling / Enquiry Split */}
        <div
          ref={ref}
          id="enquiry-section"
          className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          {/* Left: Accessible FAQ Accordion */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider mb-3">
              Common Questions
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight mb-6">
              Frequently Asked Questions
            </h2>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? "border-blue-200 bg-blue-50/30"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-[family-name:var(--font-display)] font-bold text-sm sm:text-base text-[#0F172A]"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#2563EB]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Direct Campus Info Card */}
            <div className="mt-6 rounded-2xl bg-[#0B1120] text-white p-5 space-y-2.5 text-xs">
              <p className="font-bold text-sm text-white">
                Prefer speaking directly with an Academic Advisor?
              </p>
              <div className="flex items-center gap-2 text-slate-300">
                <Phone className="w-4 h-4 text-[#FFB800] shrink-0" />
                <span>{settings.supportPhone}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4 text-[#60A5FA] shrink-0" />
                <span>{settings.contactEmail}</span>
              </div>
              <div className="flex items-start gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </div>
            </div>
          </div>

          {/* Right: Book Free Demo / Admission Enquiry Form */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-white border border-slate-200 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.12)] p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-bold text-[#2563EB] uppercase tracking-wider mb-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                <span>Free Career Counseling &amp; Demo</span>
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#0F172A]">
                Reserve Your Seat for 2026–27
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 mb-6">
                Share your details and our program advisor will help you choose the ideal cohort or degree track.
              </p>

              <form onSubmit={onSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={onInputChange}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enquiry-mobile"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="enquiry-mobile"
                      name="mobile"
                      type="tel"
                      required
                      value={formData.mobile}
                      onChange={onInputChange}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={onInputChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enquiry-city"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      City
                    </label>
                    <input
                      id="enquiry-city"
                      name="city"
                      type="text"
                      value={formData.city}
                      onChange={onInputChange}
                      placeholder="e.g., Patna"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-course"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Interested Program
                  </label>
                  <select
                    id="enquiry-course"
                    name="course"
                    value={formData.course}
                    onChange={onInputChange}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0F172A] bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
                  >
                    <option>Full Stack Development with AI Engineering</option>
                    <option>Data Analytics & Business Intelligence</option>
                    <option>Digital Growth & Performance Marketing</option>
                    <option>BCA (Bachelor of Computer Application)</option>
                    <option>BBA (Bachelor of Business Administration)</option>
                    <option>Pre-Medical (NEET) & IIT-JEE Foundation</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-remarks"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Career Goal or Query
                  </label>
                  <textarea
                    id="enquiry-remarks"
                    name="remarks"
                    rows={3}
                    value={formData.remarks}
                    onChange={onInputChange}
                    placeholder="Tell us what you're aiming for..."
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white font-bold text-sm shadow-lg shadow-blue-600/20 transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? "Submitting..." : "Request Free Demo & Counseling"}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default TestimonialsFaqEnquirySection;
