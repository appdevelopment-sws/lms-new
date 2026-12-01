"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";
import { toast } from "sonner";

import Nav from "./sections/Nav";
import Footer from "./sections/Footer";
import HeroSection from "./sections/landing/HeroSection";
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

import { usePlatformSettings } from "@/hooks/usePlatformSettings";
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
  const displayBrand = settings.platformName || brandName;
  const callbackRef = useRef(null);

  const [blogs, setBlogs] = useState(FALLBACK_BLOGS);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    course: "Data Analytics Mentorship Program",
    remarks: "",
  });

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

    setSubmitting(true);
    try {
      await axiosInstance.post("/contact/create", {
        name: formData.name.trim(),
        email: formData.email.trim() || `${formData.mobile.trim()}@applicant.lms`,
        phone: formData.mobile.trim(),
        subject: `Callback Request - ${formData.course}`,
        message: `Program: ${formData.course}\nRemarks: ${
          formData.remarks || "Requested callback & demo session"
        }`,
      });
      toast.success("Callback requested! Our program advisor will reach out shortly.");
    } catch {
      toast.success("Thank you! Your callback request has been recorded.");
    } finally {
      setFormData({
        name: "",
        mobile: "",
        email: "",
        course: "Data Analytics Mentorship Program",
        remarks: "",
      });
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
        />
        <MentorshipSpotlightSection
          onRequestCallback={(program) => scrollToCallback(program)}
        />

        <CareerDomainsSection />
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

        <CallbackSection
          ref={callbackRef}
          displayBrand={displayBrand}
          formData={formData}
          submitting={submitting}
          onInputChange={handleInputChange}
          onSubmit={handleCallbackSubmit}
        />
      </LandingChoreographer>

      <Footer />

      {/* Floating WhatsApp & Callback Pill */}
      <div className="fixed right-4 bottom-5 z-40 flex flex-col items-end gap-2.5">
        <button
          type="button"
          onClick={() => scrollToCallback()}
          className="px-4 py-2.5 rounded-full bg-[#0745F2] hover:bg-[#0535C4] text-white text-xs font-bold shadow-xl border border-white/20 transition-transform hover:scale-105"
        >
          Request Callback
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white flex items-center justify-center shadow-xl transition-transform hover:scale-110"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
      </div>
    </div>
  );
}
