"use client";

import React, { forwardRef, useMemo } from "react";
import {
  Send,
  PhoneCall,
  CheckCircle2,
  User,
  Phone,
  Mail,
  BookOpen,
  MessageSquare,
  Clock,
  Sparkles,
} from "lucide-react";
import CardPatternOverlay from "./CardPatternOverlay";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";
import { usePublicCatalog } from "@/hooks/usePublicCatalog";

const CallbackSection = forwardRef(function CallbackSection(
  { displayBrand, formData, submitting, submitted, onInputChange, onSubmit },
  ref
) {
  const settings = usePlatformSettings();
  const { courses } = usePublicCatalog();

  const programOptions = useMemo(() => {
    const titles = courses.map((c) => c.title).filter(Boolean);
    const base = new Set([
      ...titles,
      "General Counseling & Admission Inquiry",
    ]);
    if (formData.course && formData.course.trim()) {
      base.add(formData.course.trim());
    }
    return Array.from(base);
  }, [courses, formData.course]);

  return (
    <section
      ref={ref}
      id="callback-section"
      className="relative py-16 sm:py-20 bg-[#F8FAFC] border-t border-slate-200/80 scroll-mt-24 overflow-hidden"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(7,69,242,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(7,69,242,0.03)_1px,transparent_1px)] [background-size:48px_48px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[28px] overflow-hidden bg-white border border-blue-200/80 shadow-[0_28px_70px_-20px_rgba(2,25,130,0.24)] grid grid-cols-1 lg:grid-cols-12">
          {/* Left Royal-Blue Brand & Guidance Panel */}
          <div className="lg:col-span-5 relative bg-gradient-to-br from-[#021982] via-[#0428AE] to-[#0745F2] text-white p-7 sm:p-10 flex flex-col justify-between gap-8 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:36px_36px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#38BDF8]/20 blur-3xl"
            />

            <div className="relative z-10 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20 text-[11px] font-bold uppercase tracking-[0.12em] text-blue-100 backdrop-blur-md">
                <PhoneCall className="w-3.5 h-3.5 text-[#FFE066]" />
                <span>1-on-1 Career Guidance</span>
              </span>

              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-[34px] font-extrabold leading-[1.15] tracking-tight">
                Request a Callback from{" "}
                <span className="text-[#FFE066]">{displayBrand}</span>
              </h2>

              <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
                Have questions about upcoming batches, syllabus, fees, or scholarship eligibility? Share your details and our academic advisor will reach out personally.
              </p>

              <ul className="space-y-3 pt-1">
                {[
                  "Free live demo & campus orientation",
                  "Personalized course & career roadmap",
                  "Scholarship & batch schedule details",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-blue-50"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#FFE066] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Helpline Card */}
            <div className="relative z-10 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#FFE066]">
                <Clock className="w-3.5 h-3.5" />
                <span>Direct Admission Helpline</span>
              </div>
              <div className="flex flex-col gap-1.5 text-xs">
                {settings.supportPhone && (
                  <a
                    href={`tel:${settings.supportPhone.replace(/[^0-9+]/g, "")}`}
                    className="inline-flex items-center gap-2 font-bold text-white hover:text-[#FFE066] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-blue-200" />
                    <span>{settings.supportPhone}</span>
                  </a>
                )}
                {settings.contactEmail && (
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="inline-flex items-center gap-2 text-blue-100 hover:text-white transition-colors truncate"
                  >
                    <Mail className="w-3.5 h-3.5 text-blue-200 shrink-0" />
                    <span className="truncate">{settings.contactEmail}</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Patterned Form Panel */}
          <div className="lg:col-span-7 relative overflow-hidden bg-gradient-to-br from-white via-[#F6F9FF] to-[#EBF2FF] p-7 sm:p-10">
            <CardPatternOverlay variant="showcase" accent="blue" showTopBar={false} />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-extrabold text-[#0D133D]">
                    Schedule Your Advisor Call
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                    Fill in your contact details and preferred program below.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0745F2]/10 text-[#0745F2] text-[11px] font-bold">
                  <Sparkles className="w-3 h-3" />
                  <span>Fast Response</span>
                </span>
              </div>

              {submitted && (
                <div className="mb-5 rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3 text-emerald-900">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm">
                    <p className="font-bold">Callback Request Received!</p>
                    <p className="text-emerald-700 mt-0.5">
                      Our counseling team will contact you shortly on your submitted number.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={onSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="callback-name"
                      className="block text-xs font-bold text-[#0D133D] mb-1.5"
                    >
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="callback-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={onInputChange}
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border border-blue-200/80 bg-white/90 pl-10 pr-3.5 py-2.5 text-sm text-[#0D133D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0745F2]/25 focus:border-[#0745F2] transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="callback-mobile"
                      className="block text-xs font-bold text-[#0D133D] mb-1.5"
                    >
                      Mobile Number <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="callback-mobile"
                        name="mobile"
                        type="tel"
                        required
                        value={formData.mobile}
                        onChange={onInputChange}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full rounded-xl border border-blue-200/80 bg-white/90 pl-10 pr-3.5 py-2.5 text-sm text-[#0D133D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0745F2]/25 focus:border-[#0745F2] transition"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="callback-email"
                      className="block text-xs font-bold text-[#0D133D] mb-1.5"
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="callback-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={onInputChange}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-blue-200/80 bg-white/90 pl-10 pr-3.5 py-2.5 text-sm text-[#0D133D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0745F2]/25 focus:border-[#0745F2] transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="callback-course"
                      className="block text-xs font-bold text-[#0D133D] mb-1.5"
                    >
                      Interested Program
                    </label>
                    <div className="relative">
                      <BookOpen className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        id="callback-course"
                        name="course"
                        value={formData.course}
                        onChange={onInputChange}
                        className="w-full rounded-xl border border-blue-200/80 bg-white/90 pl-10 pr-3.5 py-2.5 text-sm text-[#0D133D] focus:outline-none focus:ring-2 focus:ring-[#0745F2]/25 focus:border-[#0745F2] transition cursor-pointer"
                      >
                        {programOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="callback-remarks"
                    className="block text-xs font-bold text-[#0D133D] mb-1.5"
                  >
                    Questions or Preferred Time
                  </label>
                  <div className="relative">
                    <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                    <textarea
                      id="callback-remarks"
                      name="remarks"
                      rows={3}
                      value={formData.remarks}
                      onChange={onInputChange}
                      placeholder="Any specific question, batch preference, or best time to call you?"
                      className="w-full rounded-xl border border-blue-200/80 bg-white/90 pl-10 pr-3.5 py-2.5 text-sm text-[#0D133D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0745F2]/25 focus:border-[#0745F2] transition"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#0745F2] hover:bg-[#0535C4] disabled:opacity-60 text-white font-bold text-sm shadow-[0_12px_28px_-8px_rgba(7,69,242,0.55)] hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? "Submitting Request..." : "Request A Callback"}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default CallbackSection;
