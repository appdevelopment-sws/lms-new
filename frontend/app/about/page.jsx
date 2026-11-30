"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  Layers,
  Shield,
  ShieldCheck,
  Sparkles,
  Users,
  Building,
  Target,
  ArrowRight,
  Compass,
  FileText,
  BarChart3,
  Check,
} from "lucide-react";
import Nav from "../sections/Nav";
import Footer from "../sections/Footer";
import { brandName } from "../contants";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <main className="bg-[#FAF9F6] text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white overflow-hidden">
      <Nav />

      {/* ========================================================================= */}
      {/* LUXURY MONOCHROME HERO SECTION */}
      {/* ========================================================================= */}
      <section className="relative min-h-[90vh] flex items-center pt-32 pb-20 px-6 bg-[#090B0C] text-white overflow-hidden border-b border-white/10">
        {/* Subtle Geometric Ambient Grid Overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage:
              "radial-gradient(ellipse 80% 60% at 50% 25%, black 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 60% at 50% 25%, black 40%, transparent 100%)",
          }}
        />

        {/* Ambient Radial Spotlight */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-white/[0.03] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10 w-full">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2.5 mb-6"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-white/10 border border-white/15 text-neutral-300">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              Academic Institution · Est. 1999
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.08] text-white"
          >
            About <span className="text-neutral-400">{brandName}</span>
          </motion.h1>

          {/* Staggered Subtitle */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.15 },
              },
            }}
            className="space-y-2 mb-8"
          >
            {["Shaping Careers.", "Building Intellectual Rigor."].map((text, i) => (
              <motion.h2
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-200"
              >
                {text}
              </motion.h2>
            ))}
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="max-w-2xl text-base sm:text-lg text-neutral-300 leading-relaxed font-normal mb-12"
          >
            {brandName} is a disciplined, classroom-driven academic institution
            committed to unshakeable conceptual foundations, hands-on scientific
            laboratories, and enduring competitive achievements across Foundation,
            Board, NEET, and JEE curricula.
          </motion.p>

          {/* Key Metrics Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.45 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-white/10 font-mono"
          >
            {[
              { label: "Pedagogical Legacy", val: "25+ Years" },
              { label: "Mentored Scholars", val: "15,000+" },
              { label: "Faculty Mentorship", val: "1:15 Ratio" },
              { label: "Success Rate", val: "94.8%" },
            ].map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <span className="text-2xl sm:text-3xl font-extrabold text-white">
                  {stat.val}
                </span>
                <span className="text-[11px] uppercase tracking-wider text-neutral-400 block">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* INSTITUTIONAL JOURNEY / TIMELINE */}
      {/* ========================================================================= */}
      <section className="py-24 sm:py-32 px-6 bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-20 max-w-2xl"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 block mb-2 font-semibold">
              Chronicle
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-950 mb-4">
              Our Journey Through the Decades
            </h2>
            <p className="text-neutral-600 text-base sm:text-lg leading-relaxed">
              A disciplined trajectory of consistent faculty development, pedagogical
              innovation, and student triumphs.
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative pl-8 sm:pl-12">
            {/* Vertical Line */}
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              viewport={{ once: true }}
              className="absolute left-3.5 sm:left-5 top-2 bottom-2 w-px bg-neutral-200"
            />

            <div className="space-y-16">
              {[
                {
                  year: "1999",
                  title: "Foundation & Inception",
                  desc: "Established with a resolute mission: replacing rote cramming with structured, visual classroom learning and conceptual rigor.",
                },
                {
                  year: "2008",
                  title: "Pre-Medical & Engineering Expansion",
                  desc: "Introduced dedicated NEET & JEE wings guided by senior Ex-IITian faculties, complete with subjective evaluations and CBT mock labs.",
                },
                {
                  year: "2018",
                  title: "Digital LMS & Diagnostic Testing",
                  desc: "Integrated smart AV classrooms and computerized diagnostic scorecards, offering granular heatmaps for every learner.",
                },
                {
                  year: "Present",
                  title: "Enduring Academic Excellence",
                  desc: "Now a premier regional institution producing state toppers and AIIMS/IIT scholars while maintaining an intimate 1:15 faculty ratio.",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.15,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  viewport={{ once: true }}
                  className="relative group"
                >
                  {/* Node */}
                  <span className="absolute -left-[32px] sm:-left-[44px] top-1 w-6 h-6 rounded-full bg-neutral-950 text-white font-mono text-[10px] font-bold flex items-center justify-center border-4 border-[#FAF9F6] shadow-sm group-hover:scale-110 transition-transform">
                    {index + 1}
                  </span>

                  <div className="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200 shadow-xs hover:border-neutral-900 transition-colors">
                    <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-2 font-semibold">
                      {item.year}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* VISION & MISSION (DUAL OBSIDIAN CARDS) */}
      {/* ========================================================================= */}
      <section className="relative py-24 sm:py-32 px-6 bg-[#090B0C] text-white overflow-hidden border-y border-white/10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 sm:gap-16">
          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="p-8 sm:p-12 rounded-3xl bg-neutral-900/60 border border-white/10 backdrop-blur-xl relative group hover:border-white/20 transition-all"
          >
            <div className="h-0.5 w-12 bg-white/40 mb-8 group-hover:w-24 transition-all duration-500" />
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-3 font-semibold">
              The North Star
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white mb-6 tracking-tight">
              Our Vision
            </h3>
            <p className="text-neutral-300 text-base sm:text-lg leading-relaxed font-normal">
              To be the benchmark offline and blended academic institution in India,
              distinguished by discipline, unyielding conceptual clarity, and
              ethical mentorship that molds intellectually fearless, career-ready
              leaders.
            </p>
          </motion.div>

          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            viewport={{ once: true }}
            className="p-8 sm:p-12 rounded-3xl bg-neutral-900/60 border border-white/10 backdrop-blur-xl relative group hover:border-white/20 transition-all"
          >
            <div className="h-0.5 w-12 bg-white/40 mb-8 group-hover:w-24 transition-all duration-500" />
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-3 font-semibold">
              The Daily Mandate
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white mb-6 tracking-tight">
              Our Mission
            </h3>
            <p className="text-neutral-300 text-base sm:text-lg leading-relaxed font-normal">
              To deliver structured syllabus pathways, intensive practical laboratory
              drills, and 1-on-1 faculty clinics that unlock each learner's potential,
              producing measurable academic ranks and long-term problem-solving
              acumen.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* ACADEMIC FRAMEWORK (3 PILLARS) */}
      {/* ========================================================================= */}
      <section className="py-24 sm:py-32 px-6 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 block mb-2 font-semibold">
              Methodology
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-neutral-950 mb-4 tracking-tight">
              Our Academic Framework
            </h2>
            <p className="text-neutral-600 text-base sm:text-lg">
              A cohesive pedagogical structure designed to cultivate deep clarity,
              analytical precision, and test temperament.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                num: "01",
                title: "Structured Curriculum",
                desc: "Step-by-step syllabus architecture from foundational textbook mastery to high-frequency national Olympiad and competitive drills.",
                icon: BookOpen,
              },
              {
                num: "02",
                title: "Applied Science & CBT Labs",
                desc: "Real-time physical laboratory demonstrations paired with weekly computerized simulations mirroring the exact JEE and NEET testing format.",
                icon: Layers,
              },
              {
                num: "03",
                title: "Diagnostic Monitoring",
                desc: "Objective OMR evaluations and weekly accuracy heatmaps identifying conceptual weak spots before board examinations.",
                icon: BarChart3,
              },
            ].map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: idx * 0.15 }}
                viewport={{ once: true }}
                className="p-8 sm:p-10 rounded-2xl bg-white border border-neutral-200 shadow-sm hover:border-neutral-900 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
                      Pillar {pillar.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-neutral-950 text-white flex items-center justify-center font-mono text-sm">
                      <pillar.icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 mb-4">
                    {pillar.title}
                  </h3>

                  <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* STUDENT ADVANTAGES */}
      {/* ========================================================================= */}
      <section className="py-24 sm:py-32 px-6 bg-white border-y border-neutral-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 block mb-2 font-semibold">
              The Academic Advantage
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-neutral-950 mb-4 tracking-tight">
              Benefits for Every Scholar
            </h2>
            <p className="text-neutral-600 text-base sm:text-lg">
              Engineered to ensure confidence, academic rigor, and measurable
              admission outcomes.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Personalized 1:15 Batch Cap",
                desc: "Intentionally limited cohorts ensuring every student's daily homework and doubt queries are addressed by senior faculties.",
              },
              {
                title: "Ex-IITian & Senior Faculty",
                desc: "Classroom instruction led exclusively by experienced educators with decades of verified competitive rank-producing history.",
              },
              {
                title: "Daily Practice Papers (DPP)",
                desc: "Graded exercise sets scaling from standard board textbook questions up to advanced national-level multi-concept problems.",
              },
              {
                title: "Remedial Doubt Clinics",
                desc: "Daily 2-hour faculty clinics where learners receive 1-on-1 interventions to close every conceptual gap.",
              },
              {
                title: "Hostel & GPS Transport",
                desc: "Air-conditioned hostel facilities with 24/7 silent libraries alongside safe, GPS-tracked city transport fleets.",
              },
              {
                title: "Verifiable Certifications",
                desc: "Official institutional credentials upon successfully mastering internal curriculum thresholds and mock evaluations.",
              },
            ].map((adv, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-2xl bg-[#FAF9F6] border border-neutral-200 hover:border-neutral-900 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-neutral-950 text-white flex items-center justify-center mb-5">
                  <Check className="h-4 w-4 stroke-[3]" />
                </div>
                <h4 className="text-lg font-bold text-neutral-950 mb-2">
                  {adv.title}
                </h4>
                <p className="text-sm text-neutral-600 leading-relaxed font-normal">
                  {adv.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* CAMPUS MOMENTS (CURATED GALLERY) */}
      {/* ========================================================================= */}
      <section className="py-24 sm:py-32 px-6 bg-[#090B0C] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-2 font-semibold">
              Life on Campus
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
              Academic Atmosphere
            </h2>
            <p className="text-neutral-400 text-base sm:text-lg">
              A disciplined, supportive environment centered on focused study,
              collaboration, and scientific curiosity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                src: "/images/class.png",
                caption: "Interactive AV Smart Classrooms",
                span: "lg:col-span-2",
              },
              {
                src: "/images/modernLab.png",
                caption: "Applied CBT & Science Labs",
                span: "lg:col-span-1",
              },
              {
                src: "/images/workshops.png",
                caption: "Faculty Seminars & Strategy Sessions",
                span: "lg:col-span-1",
              },
              {
                src: "/images/projects.png",
                caption: "Hands-on Student Problem Solving",
                span: "lg:col-span-1",
              },
              {
                src: "/images/team.png",
                caption: "Dedicated Faculty Mentorship",
                span: "lg:col-span-1",
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`group relative rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 aspect-video sm:aspect-auto sm:h-72 ${item.span}`}
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-xs font-mono uppercase tracking-wider text-neutral-300 font-semibold drop-shadow">
                    {item.caption}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* FINAL ADMISSION CTA */}
      {/* ========================================================================= */}
      <section className="py-24 sm:py-32 px-6 text-center bg-[#FAF9F6]">
        <div className="max-w-3xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 block mb-3 font-semibold">
            Admissions Open · 2026–2027
          </span>
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-neutral-950 mb-6">
            Excellence Through Discipline.
          </h2>
          <p className="text-neutral-600 text-base sm:text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Begin your foundational or competitive journey with structured guidance
            and senior faculty mentors.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/admission"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-mono text-xs uppercase tracking-wider font-semibold shadow-xl transition-all"
            >
              Apply for Admission
            </Link>
            <Link
              href="/courses"
              className="w-full sm:w-auto px-8 py-4 rounded-xl border border-neutral-300 hover:bg-neutral-100 text-neutral-900 font-mono text-xs uppercase tracking-wider font-semibold transition-all"
            >
              Browse All Programs
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
