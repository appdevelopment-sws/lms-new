"use client";

import React, { forwardRef } from "react";
import { Send, PhoneCall, CheckCircle2 } from "lucide-react";

const CallbackSection = forwardRef(function CallbackSection(
  { displayBrand, formData, submitting, onInputChange, onSubmit },
  ref
) {
  return (
    <section
      ref={ref}
      id="callback-section"
      className="py-16 bg-[#F8FAFC] border-t border-slate-200/80 scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-slate-200 shadow-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#0745F2] text-xs font-bold">
              <PhoneCall className="w-3.5 h-3.5" />
              1-on-1 Career Guidance
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-extrabold text-[#0F172A] leading-tight">
              Request a Callback from {displayBrand}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Have questions about cohort schedules, curriculum, or career outcomes? Our program advisor will call you back with a tailored roadmap.
            </p>
            <ul className="space-y-2 text-xs font-medium text-slate-700 pt-1">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                <span>Free live demo session access</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                <span>Personalized skill &amp; role mapping</span>
              </li>
            </ul>
          </div>

          {/* Right Form */}
          <form onSubmit={onSubmit} className="lg:col-span-7 space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <input
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={onInputChange}
                placeholder="Full Name *"
                aria-label="Full Name"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0745F2]/20 focus:border-[#0745F2]"
              />
              <input
                name="mobile"
                type="tel"
                required
                value={formData.mobile}
                onChange={onInputChange}
                placeholder="Mobile Number *"
                aria-label="Mobile Number"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0745F2]/20 focus:border-[#0745F2]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={onInputChange}
                placeholder="Email Address"
                aria-label="Email Address"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0745F2]/20 focus:border-[#0745F2]"
              />
              <select
                name="course"
                value={formData.course}
                onChange={onInputChange}
                aria-label="Select Program"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0F172A] bg-white focus:outline-none focus:ring-2 focus:ring-[#0745F2]/20 focus:border-[#0745F2]"
              >
                <option>Data Analytics Mentorship Program</option>
                <option>AI-Powered Digital Marketing Cohort</option>
                <option>Full Stack Web &amp; AI Engineering</option>
                <option>Cyber Security &amp; Ethical Hacking</option>
                <option>Product &amp; UI/UX Design Mentorship</option>
              </select>
            </div>

            <textarea
              name="remarks"
              rows={2}
              value={formData.remarks}
              onChange={onInputChange}
              placeholder="Any specific question or preferred callback time?"
              aria-label="Query or preferred callback time"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0745F2]/20 focus:border-[#0745F2]"
            />

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-[#0745F2] hover:bg-[#0535C4] disabled:opacity-60 text-white font-bold text-sm shadow-md shadow-blue-600/20 transition-all"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? "Submitting..." : "Request A Callback"}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
});

export default CallbackSection;
