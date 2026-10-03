"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Upload,
  CheckCircle2,
  AlertCircle,
  FileText,
  X,
  Sparkles,
  Users,
  GraduationCap,
  Award,
  Send,
} from "lucide-react";
import Nav from "../sections/Nav";
import Footer from "../sections/Footer";
import { CareerServices } from "@/services/career.service";
import { toast } from "sonner";

export default function CareerPage() {
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    experience: "Fresher",
    qualification: "",
    message: "",
  });

  const [resumeFile, setResumeFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size limit: 10MB
    if (file.size > 10 * 1024 * 1024) {
      toast.error("File size exceeds 10MB limit. Please upload a smaller file.");
      return;
    }

    // Check extension
    const allowed = [".pdf", ".doc", ".docx"];
    const ext = "." + file.name.split(".").pop().toLowerCase();
    if (!allowed.includes(ext)) {
      toast.error("Please upload a valid PDF, DOC, or DOCX document.");
      return;
    }

    setResumeFile(file);
    setError("");
  };

  const removeFile = () => {
    setResumeFile(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.position.trim()) {
      setError("Please fill in all required fields (Name, Email, Phone, Position).");
      toast.error("Please fill in all required fields.");
      return;
    }

    if (!resumeFile) {
      setError("Please upload your resume (PDF, DOC, or DOCX).");
      toast.error("Please upload your resume.");
      return;
    }

    setLoading(true);

    try {
      const data = new FormData();
      data.append("name", formData.name.trim());
      data.append("email", formData.email.trim());
      data.append("phone", formData.phone.trim());
      data.append("position", formData.position.trim());
      data.append("experience", formData.experience);
      data.append("qualification", formData.qualification.trim());
      data.append("message", formData.message.trim());
      data.append("resume", resumeFile);

      const res = await CareerServices.applyCareer(data);

      if (res.success) {
        setSuccess("Thank you! Your application has been submitted successfully.");
        toast.success("Application submitted successfully!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          position: "",
          experience: "Fresher",
          qualification: "",
          message: "",
        });
        setResumeFile(null);
      } else {
        setError(res.message || "Failed to submit application. Please try again.");
        toast.error(res.message || "Submission failed.");
      }
    } catch (err) {
      console.error(err);
      const errMsg = err?.response?.data?.message || err?.message || "An error occurred while submitting your application.";
      setError(errMsg);
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-[#F4FDFE] text-[#0F6F7C] min-h-screen">
      <Nav />

      {/* ================= HERO SECTION ================= */}
      <section className="pt-36 pb-20 px-6 text-center relative overflow-hidden">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-cyan-200/40 rounded-full blur-3xl pointer-events-none -z-10" />

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#178F9E]/10 text-[#0F6F7C] border border-[#178F9E]/20 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#178F9E]" />
            CAREERS AT VIGYAN ACADEMY
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight text-gray-900 leading-tight">
            Build the Future of{" "}
            <span className="text-[#178F9E]">Education</span> With Us
          </h1>

          <p className="max-w-2xl mx-auto text-gray-600 text-lg leading-relaxed mb-8">
            We are always on the lookout for visionary educators, passionate developers,
            and creative thinkers who want to make quality learning accessible to millions.
          </p>

          <div className="flex justify-center">
            <button
              onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-3.5 rounded-full font-semibold bg-[#178F9E] hover:bg-[#0F6F7C] transition-all text-white shadow-lg shadow-[#178F9E]/25 cursor-pointer"
            >
              Apply Now
            </button>
          </div>
        </motion.div>
      </section>

      {/* ================= WHY WORK WITH US ================= */}
      <section className="py-16 px-6 bg-white/70 border-y border-cyan-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Why Join Vigyan Academy?</h2>
            <p className="text-gray-600">Experience a culture that values innovation, autonomy, and impact.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Users,
                title: "Vibrant Team",
                desc: "Work with top educators, engineers, and creators who elevate your craft every day.",
              },
              {
                icon: GraduationCap,
                title: "Continuous Learning",
                desc: "Access all courses, certifications, and growth opportunities on our learning platform.",
              },
              {
                icon: Award,
                title: "Competitive Rewards",
                desc: "Industry-leading compensation, recognition bonuses, and performance incentives.",
              },
              {
                icon: Briefcase,
                title: "Impact That Matters",
                desc: "Directly empower thousands of students achieving their dreams in competitive exams.",
              },
            ].map((perk, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[#F8FCFD] p-6 rounded-2xl border border-cyan-100/80 hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-[#178F9E]/10 flex items-center justify-center mb-4 text-[#178F9E]">
                  <perk.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{perk.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{perk.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= APPLICATION FORM SECTION ================= */}
      <section ref={formRef} className="py-20 px-6 bg-gradient-to-b from-[#F4FDFE] to-cyan-50/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#178F9E]">Direct Application</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-3">Send Us Your Resume</h2>
            <p className="text-gray-600">Fill in your contact details, upload your CV, and our hiring team will review it.</p>
          </div>

          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-cyan-100">
            {success && (
              <div className="mb-8 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-emerald-900">Application Submitted!</h4>
                  <p className="text-sm text-emerald-700 mt-0.5">{success}</p>
                </div>
              </div>
            )}

            {error && (
              <div className="mb-8 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 flex items-start gap-3">
                <AlertCircle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-red-900">Submission Error</h4>
                  <p className="text-sm text-red-700 mt-0.5">{error}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#178F9E] focus:ring-2 focus:ring-[#178F9E]/20 transition text-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="e.g. rahul@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#178F9E] focus:ring-2 focus:ring-[#178F9E]/20 transition text-gray-900"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. +91 9876543210"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#178F9E] focus:ring-2 focus:ring-[#178F9E]/20 transition text-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Position Applied For <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="position"
                    required
                    value={formData.position}
                    onChange={handleInputChange}
                    placeholder="e.g. Faculty, Web Developer, Counselor"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#178F9E] focus:ring-2 focus:ring-[#178F9E]/20 transition text-gray-900"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">Experience Level</label>
                  <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#178F9E] focus:ring-2 focus:ring-[#178F9E]/20 transition text-gray-900 bg-white"
                  >
                    <option value="Fresher">Fresher (0 - 1 year)</option>
                    <option value="1-2 Years">1 - 2 Years</option>
                    <option value="3-5 Years">3 - 5 Years</option>
                    <option value="5+ Years">5+ Years</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">Highest Qualification</label>
                  <input
                    type="text"
                    name="qualification"
                    value={formData.qualification}
                    onChange={handleInputChange}
                    placeholder="e.g. B.Tech, M.Sc, B.Ed, MCA"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#178F9E] focus:ring-2 focus:ring-[#178F9E]/20 transition text-gray-900"
                  />
                </div>
              </div>

              {/* Resume File Upload */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Upload Resume / CV <span className="text-red-500">*</span>{" "}
                  <span className="text-xs text-gray-500 font-normal">(PDF, DOC, DOCX up to 10MB)</span>
                </label>

                {!resumeFile ? (
                  <label className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-[#178F9E]/40 hover:border-[#178F9E] rounded-2xl cursor-pointer bg-[#F8FCFD] hover:bg-[#F0F9FA] transition group">
                    <div className="w-12 h-12 rounded-full bg-[#178F9E]/10 flex items-center justify-center text-[#178F9E] mb-3 group-hover:scale-110 transition">
                      <Upload className="w-6 h-6" />
                    </div>
                    <span className="font-semibold text-gray-800 text-sm">Click to choose or drag & drop resume</span>
                    <span className="text-xs text-gray-500 mt-1">PDF, DOC, or DOCX formats</span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                ) : (
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-cyan-50/80 border border-cyan-200">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="w-10 h-10 rounded-xl bg-[#178F9E] text-white flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="truncate">
                        <p className="text-sm font-semibold text-gray-900 truncate">{resumeFile.name}</p>
                        <p className="text-xs text-gray-500">{(resumeFile.size / 1024).toFixed(1)} KB</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={removeFile}
                      className="p-1.5 rounded-lg hover:bg-red-100 text-gray-500 hover:text-red-600 transition"
                      title="Remove file"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Cover Letter / Message */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Cover Note / Message <span className="text-xs text-gray-500 font-normal">(Optional)</span>
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us a little bit about yourself, your accomplishments, and why you'd like to work with Vigyan Academy..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#178F9E] focus:ring-2 focus:ring-[#178F9E]/20 transition text-gray-900 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl font-bold text-white bg-[#178F9E] hover:bg-[#0F6F7C] active:scale-[0.99] transition-all shadow-lg shadow-[#178F9E]/20 flex items-center justify-center gap-2 text-base disabled:opacity-60 cursor-pointer"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Submitting Application...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Submit Application
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
