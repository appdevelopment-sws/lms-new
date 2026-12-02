"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import {
  User,
  MapPin,
  BookOpen,
  CreditCard,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Upload,
  Sparkles,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import TopBar from "../sections/TopBar";
import Nav from "../sections/Nav";
import Footer from "../sections/Footer";
import CardPatternOverlay from "../sections/landing/CardPatternOverlay";
import { registrationService } from "@/services/user/registration.service";
import { usePublicCatalog } from "@/hooks/usePublicCatalog";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";
import { brandName } from "../contants";

const STEPS = [
  { id: 1, title: "Personal Details", icon: User },
  { id: 2, title: "Address & Category", icon: MapPin },
  { id: 3, title: "Program & Photo", icon: BookOpen },
  { id: 4, title: "Review & Pay", icon: CreditCard },
];

export default function AdmissionPage() {
  const [step, setStep] = useState(1);
  const { courses } = usePublicCatalog();
  const settings = usePlatformSettings();
  const displayBrand = settings.platformName || brandName;
  const currencySymbol = settings.currency?.symbol || "₹";

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    fatherName: "",
    motherName: "",
    parentPhone: "",
    email: "",
    altEmail: "",
    phone: "",
    dob: "",
    gender: "",
    category: "",
    address: "",
    course: "",
    photo: null,
    preview: null,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const router = useRouter();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (user?.email) {
      setFormData((prev) => ({
        ...prev,
        email: user.email,
      }));
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const payload = new FormData();
      Object.keys(formData).forEach((key) => {
        if (key !== "preview" && formData[key] !== null && formData[key] !== "") {
          payload.append(key, formData[key]);
        }
      });

      await registrationService.registerStudent(payload);
      setSuccess("Student registered successfully! Redirecting...");

      setTimeout(() => {
        router.push("/admission/registered");
      }, 1000);
    } catch (err) {
      setError(err?.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    if (e.target.type === "file") {
      const file = e.target.files?.[0];
      if (file) {
        setFormData((prev) => ({
          ...prev,
          photo: file,
          preview: URL.createObjectURL(file),
        }));
      }
    } else {
      setFormData((prev) => ({
        ...prev,
        [e.target.name]: e.target.value,
      }));
    }
  };

  const isStep1Valid =
    formData.firstName &&
    formData.lastName &&
    formData.fatherName &&
    formData.motherName &&
    formData.phone &&
    formData.parentPhone &&
    formData.email &&
    formData.dob;

  const isStep2Valid = formData.address && formData.category;
  const isStep3Valid = formData.course && formData.photo;

  const nextStep = () => {
    if (
      (step === 1 && isStep1Valid) ||
      (step === 2 && isStep2Valid) ||
      (step === 3 && isStep3Valid)
    ) {
      setStep((prev) => Math.min(prev + 1, 4));
    }
  };

  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0D133D] font-sans selection:bg-[#0745F2] selection:text-white flex flex-col">
      <TopBar />
      <Nav sticky />

      {/* ================================================================= */}
      {/* ROYAL BLUE ENROLLMENT HERO                                        */}
      {/* ================================================================= */}
      <section className="relative bg-gradient-to-br from-[#021982] via-[#0428AE] to-[#0745F2] text-white py-14 sm:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:44px_44px]"
        />
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-3">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold uppercase tracking-wider text-[#FFE066]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{displayBrand} · Admissions 2026–27</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Student Enrollment &amp; Registration
          </h1>
          <p className="text-sm sm:text-base text-blue-100 max-w-xl mx-auto">
            Complete your 4-step enrollment application. One-time registration fee:{" "}
            <strong className="text-[#FFE066]">{currencySymbol}2,000</strong>
          </p>
        </div>
      </section>

      {/* ================================================================= */}
      {/* PATTERNED BODY WITH STEPPER CARD                                  */}
      {/* ================================================================= */}
      <section
        className="relative flex-1 py-12 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage:
            "radial-gradient(rgba(7, 69, 242, 0.10) 1.5px, transparent 1.5px), linear-gradient(to right, rgba(7, 69, 242, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(7, 69, 242, 0.03) 1px, transparent 1px)",
          backgroundSize: "28px 28px, 56px 56px, 56px 56px",
        }}
      >
        <div className="max-w-4xl mx-auto -mt-20 relative z-20 space-y-6">
          {/* Visual 4-Step Stepper */}
          <div className="rounded-2xl bg-white border border-blue-100 shadow-lg p-4 sm:p-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {STEPS.map((s) => {
                const Icon = s.icon;
                const isActive = step === s.id;
                const isDone = step > s.id;
                return (
                  <div
                    key={s.id}
                    className={`flex items-center gap-2.5 p-2.5 rounded-xl border transition-all ${
                      isActive
                        ? "bg-[#0745F2] text-white border-[#0745F2] shadow-md"
                        : isDone
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-slate-50 text-slate-500 border-slate-200/80"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isActive
                          ? "bg-white/20 text-white"
                          : isDone
                          ? "bg-emerald-500 text-white"
                          : "bg-white text-slate-400"
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <Icon className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold uppercase opacity-75">
                        Step {s.id}
                      </div>
                      <div className="text-xs font-extrabold truncate">
                        {s.title}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Main Form Card */}
          <div className="relative overflow-hidden rounded-[28px] bg-white border border-blue-200/80 shadow-[0_24px_60px_-15px_rgba(7,69,242,0.16)] p-6 sm:p-10">
            <CardPatternOverlay variant="showcase" accent="blue" />

            <div className="relative z-10">
              {error && (
                <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold flex items-center gap-2.5">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {success && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>{success}</span>
                </div>
              )}

              <AnimatePresence mode="wait">
                {/* STEP 1 */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ x: 40, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -40, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="text-2xl font-black text-[#0D133D]">
                        Personal &amp; Guardian Details
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        Enter student and parent contact information accurately.
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <Field label="First Name *" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="Enter first name" />
                      <Field label="Last Name *" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Enter last name" />
                      <Field label="Father's Name *" name="fatherName" value={formData.fatherName} onChange={handleChange} placeholder="Enter father's name" />
                      <Field label="Mother's Name *" name="motherName" value={formData.motherName} onChange={handleChange} placeholder="Enter mother's name" />
                      <Field label="Student Phone *" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" />
                      <Field label="Parent Phone *" name="parentPhone" value={formData.parentPhone} onChange={handleChange} placeholder="+91 98765 43210" />
                      <Field label="Email Address *" name="email" type="email" value={formData.email} onChange={handleChange} readOnly={Boolean(user?.email)} placeholder="student@example.com" />
                      <Field label="Alternate Email" name="altEmail" type="email" value={formData.altEmail} onChange={handleChange} placeholder="optional@example.com" />
                      <Field label="Date of Birth *" name="dob" type="date" value={formData.dob} onChange={handleChange} />
                      <div>
                        <label className="block text-xs font-bold text-[#0D133D] mb-1.5">
                          Gender
                        </label>
                        <select
                          name="gender"
                          value={formData.gender}
                          onChange={handleChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0745F2]"
                        >
                          <option value="">Select Gender</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex justify-end pt-4 border-t border-slate-100">
                      <NextButton onClick={nextStep} disabled={!isStep1Valid} />
                    </div>
                  </motion.div>
                )}

                {/* STEP 2 */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ x: 40, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -40, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="text-2xl font-black text-[#0D133D]">
                        Address &amp; Category
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        Provide your residential address and admission category.
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0D133D] mb-1.5">
                        Residential Address *
                      </label>
                      <textarea
                        name="address"
                        rows={3}
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="House No, Street, City, State, PIN Code"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0745F2] resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0D133D] mb-1.5">
                        Category *
                      </label>
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0745F2]"
                      >
                        <option value="">Select Category</option>
                        <option value="General">General</option>
                        <option value="OBC">OBC</option>
                        <option value="SC">SC</option>
                        <option value="ST">ST</option>
                      </select>
                    </div>

                    <div className="flex justify-between pt-4 border-t border-slate-100">
                      <BackButton onClick={prevStep} />
                      <NextButton onClick={nextStep} disabled={!isStep2Valid} />
                    </div>
                  </motion.div>
                )}

                {/* STEP 3 */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ x: 40, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -40, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="text-2xl font-black text-[#0D133D]">
                        Select Program &amp; Upload Photo
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        Choose your target program/class and upload a passport-size photo.
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0D133D] mb-1.5">
                        Program / Class *
                      </label>
                      <select
                        name="course"
                        value={formData.course}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0745F2]"
                      >
                        <option value="">Select Program or Class</option>
                        {courses.map((c) => (
                          <option key={c._id} value={c.title}>
                            {c.title}
                          </option>
                        ))}
                        <option value="6">Class 6</option>
                        <option value="7">Class 7</option>
                        <option value="8">Class 8</option>
                        <option value="9">Class 9</option>
                        <option value="10">Class 10</option>
                      </select>
                    </div>

                    <div className="space-y-3">
                      <label className="block text-xs font-bold text-[#0D133D]">
                        Student Photograph *
                      </label>

                      <label className="flex flex-col items-center justify-center gap-2 p-6 rounded-2xl border-2 border-dashed border-blue-200 bg-[#F8FAFF] hover:bg-[#EEF4FF] cursor-pointer transition">
                        <Upload className="w-7 h-7 text-[#0745F2]" />
                        <span className="text-xs sm:text-sm font-bold text-[#0D133D]">
                          {formData.photo ? formData.photo.name : "Click to upload student photo"}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          PNG, JPG or JPEG (max 5MB)
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleChange}
                          className="hidden"
                        />
                      </label>

                      {formData.preview && (
                        <div className="flex items-center gap-4 pt-2">
                          <img
                            src={formData.preview}
                            alt="Student preview"
                            className="w-24 h-24 object-cover rounded-2xl border-2 border-[#0745F2]/30 shadow-md"
                          />
                          <div className="text-xs text-emerald-700 font-bold">
                            Photo ready for submission
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between pt-4 border-t border-slate-100">
                      <BackButton onClick={prevStep} />
                      <NextButton onClick={nextStep} disabled={!isStep3Valid} />
                    </div>
                  </motion.div>
                )}

                {/* STEP 4 */}
                {step === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ x: 40, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -40, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6 text-center"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-[#0745F2]/10 text-[#0745F2] flex items-center justify-center mx-auto">
                      <ShieldCheck className="w-7 h-7" />
                    </div>

                    <div>
                      <h2 className="text-2xl font-black text-[#0D133D]">
                        Confirm &amp; Complete Registration
                      </h2>
                      <p className="text-sm text-slate-600 mt-1">
                        Review your application summary before proceeding.
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#F8FAFF] border border-blue-100 p-5 text-left grid sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                      <div>
                        <span className="text-slate-500">Student:</span>{" "}
                        <strong className="text-[#0D133D]">
                          {formData.firstName} {formData.lastName}
                        </strong>
                      </div>
                      <div>
                        <span className="text-slate-500">Email:</span>{" "}
                        <strong className="text-[#0D133D]">{formData.email}</strong>
                      </div>
                      <div>
                        <span className="text-slate-500">Phone:</span>{" "}
                        <strong className="text-[#0D133D]">{formData.phone}</strong>
                      </div>
                      <div>
                        <span className="text-slate-500">Program:</span>{" "}
                        <strong className="text-[#0745F2]">{formData.course}</strong>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-gradient-to-r from-[#021982] to-[#0745F2] text-white p-5 flex items-center justify-between">
                      <div className="text-left">
                        <div className="text-xs text-blue-200 font-semibold">
                          Registration Fee
                        </div>
                        <div className="text-2xl font-black text-[#FFE066]">
                          {currencySymbol}2,000
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
                        100% Secure Checkout
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
                      <BackButton onClick={prevStep} />
                      <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={loading}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#FFB800] hover:bg-[#ffc633] disabled:opacity-60 text-[#0D133D] font-extrabold text-sm shadow-lg transition cursor-pointer"
                      >
                        <span>
                          {loading
                            ? "Submitting..."
                            : `Pay ${currencySymbol}2,000 & Submit`}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function NextButton({ onClick, disabled }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-extrabold transition ${
        disabled
          ? "bg-slate-200 text-slate-400 cursor-not-allowed"
          : "bg-[#0745F2] hover:bg-[#0535C4] text-white shadow-md cursor-pointer"
      }`}
    >
      <span>Continue</span>
      <ArrowRight className="w-4 h-4" />
    </button>
  );
}

function BackButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 text-[#0D133D] hover:bg-slate-50 text-sm font-bold transition cursor-pointer"
    >
      <ArrowLeft className="w-4 h-4" />
      <span>Back</span>
    </button>
  );
}

function Field({ label, name, type = "text", onChange, value, readOnly = false, placeholder = "" }) {
  return (
    <div>
      <label className="block text-xs font-bold text-[#0D133D] mb-1.5">
        {label}
      </label>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        readOnly={readOnly}
        placeholder={placeholder}
        className={`w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0745F2] ${
          readOnly ? "bg-slate-50 text-slate-500" : "bg-white"
        }`}
      />
    </div>
  );
}
