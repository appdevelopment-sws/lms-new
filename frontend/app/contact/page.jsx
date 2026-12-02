"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  CheckCircle2,
  Sparkles,
  MessageSquare,
} from "lucide-react";
import TopBar from "../sections/TopBar";
import Nav from "../sections/Nav";
import Footer from "../sections/Footer";
import { ContactServices } from "@/services/contact.service";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";
import { brandName } from "../contants";

export default function ContactPage() {
  const settings = usePlatformSettings();
  const displayBrand = settings.platformName || brandName;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const res = await ContactServices.createContact(formData);
      if (res.success) {
        setSuccess("Your message has been sent successfully! Our team will reach out shortly.");
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        setError("Failed to send message. Please try again.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const email = settings.contactEmail || "info@pramilacademy.com";
  const phone = settings.supportPhone || "+91 87092 45678";
  const address = settings.address || "Patna, Bihar, India";

  return (
    <main className="bg-[#F8FAFC] text-[#0D133D] font-sans selection:bg-[#0745F2] selection:text-white">
      <TopBar />
      <Nav sticky />

      {/* ================= ROYAL BLUE HERO ================= */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#021982] via-[#0745F2] to-[#1D35EC] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center relative z-10 space-y-4"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs font-bold uppercase tracking-wider text-[#FFE066]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            We&apos;d Love to Hear From You
          </h1>
          <p className="max-w-2xl mx-auto text-blue-100 text-sm sm:text-base leading-relaxed">
            Have questions about courses, upcoming batches, fees, or
            partnerships? Reach out to {displayBrand} and our team will respond
            promptly.
          </p>
        </motion.div>
      </section>

      {/* ================= MAIN CONTACT CARD ================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 -mt-8 relative z-20">
        <div className="rounded-[28px] overflow-hidden bg-white border border-blue-200/80 shadow-[0_28px_70px_-20px_rgba(2,25,130,0.2)] grid grid-cols-1 lg:grid-cols-12">
          {/* Left Royal Blue Info Panel */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#021982] via-[#0428AE] to-[#0745F2] text-white p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold">Contact Information</h2>
                <p className="text-xs sm:text-sm text-blue-100 mt-1.5">
                  Connect with our academic counselors and support desk directly.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={`tel:${phone.replace(/[^0-9+]/g, "")}`}
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/10 border border-white/15 hover:bg-white/15 transition"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FFB800] text-[#0D133D] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-blue-200">
                      Phone
                    </div>
                    <div className="text-sm font-bold text-white mt-0.5">
                      {phone}
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${email}`}
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/10 border border-white/15 hover:bg-white/15 transition"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/15 text-[#FFE066] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-blue-200">
                      Email
                    </div>
                    <div className="text-sm font-bold text-white mt-0.5 break-all">
                      {email}
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/10 border border-white/15">
                  <div className="w-10 h-10 rounded-xl bg-white/15 text-[#FFE066] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-blue-200">
                      Campus / Office
                    </div>
                    <div className="text-sm font-bold text-white mt-0.5">
                      {address}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white/10 border border-white/15 p-4 flex items-center gap-3 text-xs text-blue-100">
              <Clock className="w-4 h-4 text-[#FFE066] shrink-0" />
              <span>Support Hours: Mon – Sat, 9:00 AM – 7:00 PM IST</span>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-8 sm:p-10">
            <div className="mb-6">
              <h3 className="text-2xl font-extrabold text-[#0D133D]">
                Send Us a Message
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Fill out the form below and we&apos;ll get back to you within 24 hours.
              </p>
            </div>

            {success && (
              <div className="mb-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>{success}</span>
              </div>
            )}
            {error && (
              <div className="mb-5 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0D133D] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0745F2] focus:border-[#0745F2]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0D133D] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0745F2] focus:border-[#0745F2]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0D133D] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0745F2] focus:border-[#0745F2]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0D133D] mb-1.5">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Course inquiry, support, etc."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0745F2] focus:border-[#0745F2]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0D133D] mb-1.5">
                  Message *
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0745F2] focus:border-[#0745F2] resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#0745F2] hover:bg-[#0535C4] disabled:opacity-60 text-white font-bold text-sm shadow-[0_12px_28px_-8px_rgba(7,69,242,0.55)] hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{loading ? "Sending Message..." : "Send Message"}</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
