"use client";

import React, { useState, useEffect, useRef } from "react";
import { Phone, X } from "lucide-react";
import { toast } from "sonner";

import Nav from "./sections/Nav";
import Footer from "./sections/Footer";
import HeroSection from "./sections/landing/HeroSection";
import StatsAndCoursesSection from "./sections/landing/StatsAndCoursesSection";
import HeroBridgeMarquee from "./sections/landing/HeroBridgeMarquee";
import LandingChoreographer from "./sections/landing/LandingChoreographer";
import MentorshipSpotlightSection from "./sections/landing/MentorshipSpotlightSection";
import CareerDomainsSection from "./sections/landing/CareerDomainsSection";
import ImpactBentoSection from "./sections/landing/ImpactBentoSection";
import CareerHighlightSection from "./sections/landing/CareerHighlightSection";
import CareerTrackExplorerSection from "./sections/landing/CareerTrackExplorerSection";
import LearningHubsSection from "./sections/landing/LearningHubsSection";
import CareerEngineSection from "./sections/landing/CareerEngineSection";
import AlumniSpotlightShowcase from "./sections/landing/AlumniSpotlightShowcase";
import MasterclassesAndStoriesSection from "./sections/landing/MasterclassesAndStoriesSection";
import CallbackSection from "./sections/landing/CallbackSection";
import AnimatedSkillsMarquee from "./sections/landing/AnimatedSkillsMarquee";

import { usePlatformSettings } from "@/hooks/usePlatformSettings";
import { usePublicCatalog } from "@/hooks/usePublicCatalog";
import { ContactServices } from "@/services/contact.service";
import axiosInstance from "@/app/utils/axiosinterceptor";
import { brandName } from "./contants";
import TopBar from "./sections/TopBar";

const FALLBACK_BLOGS = [
  {
    _id: "1",
    title: "How to Build a Standout Data Analytics Portfolio in 2026",
    createdAt: "2026-01-12",
    category: "Career Guide",
    thumbnail: "/images/blog1.png",
  },
  {
    _id: "2",
    title: "Full Stack Engineering Roadmap: From Fundamentals to Cloud",
    createdAt: "2026-01-24",
    category: "Tech",
    thumbnail: "/images/blog2.png",
  },
  {
    _id: "3",
    title: "AI Tools Every Digital Marketer Should Master This Year",
    createdAt: "2026-02-04",
    category: "Marketing",
    thumbnail: "/images/blog3.png",
  },
];

export default function Home() {
  const settings = usePlatformSettings();
  const { courses } = usePublicCatalog();
  const displayBrand = settings.platformName || brandName;
  const callbackRef = useRef(null);

  const defaultProgram =
    courses[0]?.title || "General Counseling & Admission Inquiry";

  const [blogs, setBlogs] = useState(FALLBACK_BLOGS);
  const [submitting, setSubmitting] = useState(false);
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);
  const [showCallbackModal, setShowCallbackModal] = useState(false);

  useEffect(() => {
    const handleOpenEnquire = () => setShowCallbackModal(true);
    window.addEventListener("open-enquire-modal", handleOpenEnquire);

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("enquire") === "1") {
        setShowCallbackModal(true);
      }
    }

    return () => window.removeEventListener("open-enquire-modal", handleOpenEnquire);
  }, []);

  useEffect(() => {
    if (callbackSubmitted) return;
    if (typeof window !== "undefined" && sessionStorage.getItem("callbackPopupShown")) {
      return;
    }
    const timer = setTimeout(() => {
      setShowCallbackModal(true);
      if (typeof window !== "undefined") {
        sessionStorage.setItem("callbackPopupShown", "1");
      }
    }, 15000);
    return () => clearTimeout(timer);
  }, [callbackSubmitted]);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    course: "",
    remarks: "",
  });

  useEffect(() => {
    if (!formData.course && defaultProgram) {
      setFormData((prev) => ({ ...prev, course: defaultProgram }));
    }
  }, [defaultProgram, formData.course]);

  useEffect(() => {
    const fetchPublishedBlogs = async () => {
      try {
        const res = await axiosInstance.get("/blogs?limit=3");
        if (res.data?.success && Array.isArray(res.data.blogs) && res.data.blogs.length > 0) {
          setBlogs(res.data.blogs);
        }
      } catch {
        // Keep fallback guides when API is unavailable
      }
    };
    fetchPublishedBlogs();
  }, []);

  const scrollToCallback = (selectedCourse) => {
    if (typeof selectedCourse === "string" && selectedCourse.trim()) {
      setFormData((prev) => ({ ...prev, course: selectedCourse }));
    }
    callbackRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCallbackSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.mobile.trim()) {
      toast.error("Please enter your name and mobile number");
      return;
    }

    const selectedProgram = formData.course || defaultProgram;
    setSubmitting(true);
    setCallbackSubmitted(false);
    try {
      await ContactServices.createContact({
        type: "callback",
        name: formData.name.trim(),
        email:
          formData.email.trim() ||
          `${formData.mobile.trim().replace(/[^0-9]/g, "") || "lead"}@applicant.lms`,
        phone: formData.mobile.trim(),
        program: selectedProgram,
        subject: `Callback Request - ${selectedProgram}`,
        message: `Program: ${selectedProgram}\nRemarks: ${
          formData.remarks.trim() || "Requested callback & demo session"
        }`,
      });
      toast.success("Callback requested! Our program advisor will reach out shortly.");
      setCallbackSubmitted(true);
      setFormData({
        name: "",
        mobile: "",
        email: "",
        course: defaultProgram,
        remarks: "",
      });
    } catch (err) {
      toast.error(
        err?.response?.data?.message ||
          "Could not submit your callback request. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = settings.whatsappNumber
    ? `https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, "")}`
    : "https://wa.me/919155578520";

  return (
    <div className="min-h-screen bg-white text-[#0F172A] font-sans antialiased overflow-x-clip selection:bg-[#0745F2] selection:text-white">
      <TopBar />
      <Nav sticky />

      <LandingChoreographer>
        <HeroSection
          displayBrand={displayBrand}
          settings={settings}
          onEnquire={() => scrollToCallback()}
        />
        <StatsAndCoursesSection
          displayBrand={displayBrand}
          courses={courses}
          onRegisterBatch={(program) => scrollToCallback(program)}
        />

        {/* <MentorshipSpotlightSection
          onRequestCallback={(program) => scrollToCallback(program)}
        /> */}

<HeroBridgeMarquee />

        <ImpactBentoSection
          displayBrand={displayBrand}
          onBookDemo={() => scrollToCallback()}
        />

        <CareerHighlightSection
          displayBrand={displayBrand}
          onRequestCallback={() => scrollToCallback()}
        />

        <CareerTrackExplorerSection
          onApplyClick={(program) => scrollToCallback(program)}
        />
        <AnimatedSkillsMarquee />

        <LearningHubsSection
          displayBrand={displayBrand}
          onBookVisit={() => scrollToCallback("Center Visit & Counseling")}
        />

        <CareerEngineSection displayBrand={displayBrand} />

        <AlumniSpotlightShowcase
          displayBrand={displayBrand}
          onTalkToAdvisor={(program) => scrollToCallback(program)}
        />

        <MasterclassesAndStoriesSection
          displayBrand={displayBrand}
          blogs={blogs}
          onRegisterMasterclass={(topic) => scrollToCallback(`Masterclass: ${topic}`)}
        />
        <CareerDomainsSection />

        <CallbackSection
          ref={callbackRef}
          displayBrand={displayBrand}
          formData={formData}
          submitting={submitting}
          submitted={callbackSubmitted}
          onInputChange={handleInputChange}
          onSubmit={handleCallbackSubmit}
        />
      </LandingChoreographer>

      <Footer />

      {/* 15-Second Callback Popup Modal */}
      {showCallbackModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 overflow-y-auto"
          onClick={() => setShowCallbackModal(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Request a Callback"
        >
          <div
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[28px] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowCallbackModal(false)}
              aria-label="Close callback popup"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-slate-950 flex items-center justify-center shadow-md transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <CallbackSection
              isModal
              displayBrand={displayBrand}
              formData={formData}
              submitting={submitting}
              submitted={callbackSubmitted}
              onInputChange={handleInputChange}
              onSubmit={handleCallbackSubmit}
            />
          </div>
        </div>
      )}

      {/* Floating WhatsApp & Call Buttons */}
      <div className="fixed right-4 bottom-5 z-40 flex flex-col items-end gap-2.5">
        <button
          type="button"
          onClick={() => scrollToCallback()}
          aria-label="Request Callback"
          className="w-12 h-12 rounded-full bg-[#0745F2] hover:bg-[#0535C4] text-white flex items-center justify-center shadow-xl border border-white/20 transition-transform hover:scale-110 cursor-pointer"
        >
          <Phone className="w-5 h-5" />
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-12 h-12 rounded-full flex items-center justify-center transition-transform hover:scale-110"
        >
          <img
            src="/images/whatsapp.png"
            alt="WhatsApp"
            className="w-12 h-12 object-contain drop-shadow-xl"
          />
        </a>
      </div>
    </div>
  );
}
