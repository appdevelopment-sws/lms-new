"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  BookOpen,
  Star,
  Users,
  Clock,
  CheckCircle2,
  Award,
  ChevronRight,
  GraduationCap,
  Filter,
  Sparkles,
  X,
  Calendar,
  Check,
  ArrowRight,
  Layers,
  HelpCircle,
  PhoneCall,
} from "lucide-react";
import Nav from "../sections/Nav";
import Footer from "../sections/Footer";
import Link from "next/link";
import { brandName } from "../contants";

export default function CoursesPage() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [onlyFree, setOnlyFree] = useState(false);
  const [sortBy, setSortBy] = useState("popular");
  const [activeCourseModal, setActiveCourseModal] = useState(null);

  const categories = [
    "All",
    "Class 11 & 12 (NEET / JEE)",
    "Class 9 & 10 (Foundation)",
    "Class 6 to 8 (Junior)",
    "Free Online Series",
  ];

  // Comprehensive, realistic academic course data aligned with Vigyan Academy's 25+ year legacy
  const coursesList = [
    {
      id: 1,
      title: "NEET Medical Achievers Batch (Class 11 & 12)",
      category: "Class 11 & 12 (NEET / JEE)",
      target: "Class 11th, 12th & Droppers",
      subjects: ["Physics", "Chemistry", "Biology (Botany + Zoology)"],
      duration: "2-Year Comprehensive",
      lessons: "360+ Lectures",
      tests: "48 Unit & Mock Tests",
      rating: 4.9,
      reviewsCount: 840,
      students: "3,500+ Enrolled",
      price: "Admission Open",
      isFree: false,
      badge: "Flagship Medical",
      img: "/images/smartLearning.png",
      description:
        "Rigorous classroom preparation for NEET-UG with complete NCERT line-by-line coverage, specialized DPPs, audio-visual smart learning, and daily doubt clearance counters.",
      curriculum: [
        "Complete NCERT Coverage with Concept Deep-Dives",
        "Weekly OMR-Based NEET Pattern All-India Tests",
        "Dedicated Daily 2-Hour Doubt Solving Session",
        "Personalized Academic Mentorship & Progress Report",
        "Physics Numerical Problem Solving Workshops",
        "Biology High-Yield Mnemonics & Mindmaps",
      ],
    },
    {
      id: 2,
      title: "JEE Main & Advanced Pinnacle Batch (Class 11 & 12)",
      category: "Class 11 & 12 (NEET / JEE)",
      target: "Class 11th & 12th Engineering Aspirants",
      subjects: ["Physics", "Chemistry", "Mathematics"],
      duration: "2-Year Intensive",
      lessons: "340+ Lectures",
      tests: "52 Computer-Based Tests",
      rating: 4.9,
      reviewsCount: 720,
      students: "2,800+ Enrolled",
      price: "Admission Open",
      isFree: false,
      badge: "Flagship Engineering",
      img: "/images/modernLab.png",
      description:
        "Master advanced problem-solving techniques for JEE Main and JEE Advanced with veteran faculties. Emphasis on multi-concept problems and speed-accuracy optimization.",
      curriculum: [
        "Advanced Problem Solving & Previous 15 Years JEE Questions",
        "CBT Mock Test Series matching NTA Real Exam UI",
        "In-depth Organic & Inorganic Chemistry Reaction Mechanisms",
        "Calculus, Algebra & 3D Geometry Intensive Drills",
        "Physics Olympiad & Advanced Mechanics Problem Sets",
      ],
    },
    {
      id: 3,
      title: "Class 10 Board Excellence & NTSE Pre-Foundation",
      category: "Class 9 & 10 (Foundation)",
      target: "Class 10th CBSE & State Boards",
      subjects: ["Science (Phy/Chem/Bio)", "Mathematics", "Social Science", "English"],
      duration: "1-Year Academic Program",
      lessons: "220+ Lectures",
      tests: "30 Chapter Tests + 6 Pre-Boards",
      rating: 4.8,
      reviewsCount: 650,
      students: "4,200+ Enrolled",
      price: "Admission Open",
      isFree: false,
      badge: "Board Toppers",
      img: "/images/class.png",
      description:
        "Holistic curriculum ensuring 95%+ in Board examinations along with foundational analytical skills for NTSE and future competitive exams like NEET & JEE.",
      curriculum: [
        "Complete Syllabus coverage before October with 3 Revision Cycles",
        "Answer Writing Presentation Masterclasses by Board Evaluators",
        "Regular Science Experiments and Practical Demonstrations",
        "Mathematics Step-by-Step Problem Solving Methodologies",
        "Comprehensive Social Science Flowcharts & Timeline Notes",
      ],
    },
    {
      id: 4,
      title: "Class 9 Conceptual Spark & Foundation Batch",
      category: "Class 9 & 10 (Foundation)",
      target: "Class 9th Students",
      subjects: ["Physics", "Chemistry", "Biology", "Mathematics", "English"],
      duration: "1-Year Academic Program",
      lessons: "200+ Lectures",
      tests: "24 Assessment Tests",
      rating: 4.8,
      reviewsCount: 510,
      students: "3,100+ Enrolled",
      price: "Admission Open",
      isFree: false,
      badge: "Foundation",
      img: "/images/popular1.png",
      description:
        "Bridge the gap between middle school and secondary education. Develop rock-solid fundamentals in Science & Maths that make high school effortless.",
      curriculum: [
        "Conceptual clarity with real-life application examples",
        "Step-by-step guidance in algebra, geometry, and laws of motion",
        "Active doubt resolution classes for every chapter",
        "Olympiad & Talent Search exam preparatory modules",
      ],
    },
    {
      id: 5,
      title: "Junior Scholars Program (Classes 6th to 8th)",
      category: "Class 6 to 8 (Junior)",
      target: "Class 6th, 7th & 8th Students",
      subjects: ["Science", "Mathematics", "English Grammar", "Mental Ability / Reasoning"],
      duration: "Annual School Support",
      lessons: "180+ Lectures",
      tests: "Weekly Activity & Quizzes",
      rating: 4.9,
      reviewsCount: 430,
      students: "2,400+ Enrolled",
      price: "Admission Open",
      isFree: false,
      badge: "Junior Excellence",
      img: "/images/popular2.png",
      description:
        "Cultivate curiosity, scientific temper, and strong mathematical aptitude through activity-based learning, interactive animations, and regular tests.",
      curriculum: [
        "Mental Ability & Logical Reasoning fundamentals",
        "Science fun experiments & visual learning concepts",
        "Vedic Mathematics shortcuts for rapid calculation",
        "School syllabus synchronization & homework assistance",
      ],
    },
    {
      id: 6,
      title: "Free NEET & JEE Concept Revision & Formula Series",
      category: "Free Online Series",
      target: "All 11th, 12th & Repeaters",
      subjects: ["Physics Formulas", "Chemistry Reactions", "Maths Tricks"],
      duration: "Self-Paced Video Course",
      lessons: "65 Video Lessons",
      tests: "12 Practice Quizzes",
      rating: 4.9,
      reviewsCount: 1250,
      students: "15,000+ Students",
      price: "100% Free",
      isFree: true,
      badge: "Free Online",
      img: "/images/livesession.png",
      description:
        "High-yield quick revision videos covering key formulas, shortcut tricks, and most frequently asked questions in NEET and JEE exams.",
      curriculum: [
        "Most Repeated 500 Questions with Detailed Video Solutions",
        "Complete Physics & Physical Chemistry Formula Cheat-Sheet",
        "Named Reactions in Organic Chemistry at a Glance",
        "Quick mental math shortcuts for competitive exams",
      ],
    },
    {
      id: 7,
      title: "Free Foundation Science & Mathematics Masterclass",
      category: "Free Online Series",
      target: "Class 8th, 9th & 10th",
      subjects: ["Science Core Concepts", "Maths Problem Solving"],
      duration: "Online Access",
      lessons: "45 Video Lessons",
      tests: "10 Chapter Assessments",
      rating: 4.8,
      reviewsCount: 910,
      students: "11,200+ Students",
      price: "100% Free",
      isFree: true,
      badge: "Free Online",
      img: "/images/edu.png",
      description:
        "Free introductory masterclass for school students to eliminate exam fear, build problem-solving speed, and achieve conceptual mastery.",
      curriculum: [
        "Core foundational concepts explained with everyday animations",
        "Common mistakes students make in school exams and how to avoid them",
        "Time management tips for final board preparations",
      ],
    },
    {
      id: 8,
      title: "Complete Board Test Series & Question Bank (Class 10 & 12)",
      category: "Class 9 & 10 (Foundation)",
      target: "Class 10th & 12th Board Aspirants",
      subjects: ["All Board Subjects (CBSE & State)"],
      duration: "5 Months Exam Prep",
      lessons: "50+ Model Test Papers",
      tests: "Evaluated by Expert Faculty",
      rating: 4.9,
      reviewsCount: 580,
      students: "2,900+ Enrolled",
      price: "Admission Open",
      isFree: false,
      badge: "Test Series",
      img: "/images/stsuccess.png",
      description:
        "Authentic board-pattern sample papers with rigorous correction by senior examiners, personalized feedback reports, and step-by-step marking schemes.",
      curriculum: [
        "Strictly based on latest CBSE & State Board syllabus blueprints",
        "Line-by-line examiner remarks highlighting score improvement areas",
        "Model toppers' answer booklets for reference",
      ],
    },
  ];

  // Filtering & Search
  const filteredCourses = useMemo(() => {
    return coursesList
      .filter((c) => {
        const matchesQuery =
          query.trim() === "" ||
          c.title.toLowerCase().includes(query.toLowerCase()) ||
          c.target.toLowerCase().includes(query.toLowerCase()) ||
          c.description.toLowerCase().includes(query.toLowerCase()) ||
          c.subjects.some((s) => s.toLowerCase().includes(query.toLowerCase()));

        const matchesCat =
          selectedCategory === "All" || c.category === selectedCategory;

        const matchesFree = onlyFree ? c.isFree === true : true;

        return matchesQuery && matchesCat && matchesFree;
      })
      .sort((a, b) => {
        if (sortBy === "rating") return b.rating - a.rating;
        if (sortBy === "reviews") return b.reviewsCount - a.reviewsCount;
        return a.id - b.id; // default order
      });
  }, [coursesList, query, selectedCategory, onlyFree, sortBy]);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("All");
    setOnlyFree(false);
    setSortBy("popular");
  };

  return (
    <main className="bg-[#F4FDFE] text-[#0F6F7C] min-h-screen">
      <Nav />

      {/* ================= HERO SECTION ================= */}
      <section className="pt-36 pb-16 px-6 text-center relative overflow-hidden">
        {/* Soft background glow */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[360px] bg-cyan-200/35 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#178F9E]/10 text-[#0F6F7C] border border-[#178F9E]/25 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#178F9E]" />
              ACADEMIC & COMPETITIVE EXCELLENCE • 25+ YEARS
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight text-gray-900 leading-tight">
              Explore Our <span className="text-[#178F9E]">Courses</span> & Programs
            </h1>

            <p className="max-w-2xl mx-auto text-gray-600 text-base sm:text-lg leading-relaxed mb-8">
              From foundational school programs (6th–10th) to intensive NEET & JEE coaching (11th–12th) —
              structured learning with expert faculty, regular doubt classes, and proven results.
            </p>
          </motion.div>

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="max-w-2xl mx-auto bg-white rounded-2xl p-2.5 shadow-xl border border-cyan-100 flex items-center gap-3"
          >
            <div className="pl-3 text-gray-400">
              <Search className="w-5 h-5 text-[#178F9E]" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by class, subject (e.g. Physics, NEET, Class 10)..."
              className="flex-1 bg-transparent py-2 text-gray-900 placeholder:text-gray-400 text-sm sm:text-base outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="p-1 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 mr-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => {}}
              className="px-6 py-2.5 rounded-xl font-semibold bg-[#178F9E] hover:bg-[#0F6F7C] text-white text-sm transition-all shadow-md shadow-[#178F9E]/20"
            >
              Search
            </button>
          </motion.div>
        </div>
      </section>

      {/* ================= FILTER PILLS & CONTROLS ================= */}
      <section className="py-6 px-6 border-y border-cyan-100 bg-white/70 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? "bg-[#178F9E] text-white shadow-md shadow-[#178F9E]/25"
                      : "bg-[#F0F9FA] text-gray-700 hover:bg-cyan-100 hover:text-[#0F6F7C]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Quick Controls: Free Checkbox + Sort + Reset */}
          <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
            <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyFree}
                onChange={(e) => setOnlyFree(e.target.checked)}
                className="w-4 h-4 rounded text-[#178F9E] focus:ring-[#178F9E] accent-[#178F9E] cursor-pointer"
              />
              Free Series Only
            </label>

            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500 font-medium">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-cyan-200 bg-white text-xs sm:text-sm font-medium text-gray-800 outline-none focus:border-[#178F9E] cursor-pointer"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="reviews">Most Reviewed</option>
              </select>
            </div>

            {(query || selectedCategory !== "All" || onlyFree) && (
              <button
                onClick={resetFilters}
                className="text-xs font-semibold text-[#178F9E] hover:underline whitespace-nowrap"
              >
                Reset All
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ================= COURSES GRID ================= */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Active Result Summary */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedCategory === "All" ? "All Academic Programs" : selectedCategory}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                Showing {filteredCourses.length} {filteredCourses.length === 1 ? "course" : "courses"}
              </p>
            </div>

            <Link
              href="/admission"
              className="hidden sm:inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#178F9E] hover:text-[#0F6F7C]"
            >
              Admission Procedure <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {filteredCourses.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-cyan-100 p-8 shadow-sm">
              <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h3 className="text-xl font-bold text-gray-800">No courses match your search</h3>
              <p className="text-gray-500 text-sm mt-1 max-w-md mx-auto">
                We couldn't find any courses matching "{query}". Try checking your spelling or clearing active filters.
              </p>
              <button
                onClick={resetFilters}
                className="mt-6 px-6 py-2.5 rounded-full font-semibold bg-[#178F9E] text-white text-sm hover:bg-[#0F6F7C] transition"
              >
                View All Courses
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCourses.map((course) => (
                <motion.article
                  key={course.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-3xl overflow-hidden border border-cyan-100/90 shadow-sm hover:shadow-xl hover:border-[#178F9E]/40 transition-all flex flex-col justify-between group"
                >
                  <div>
                    {/* Thumbnail banner */}
                    <div className="h-52 w-full overflow-hidden relative bg-cyan-50">
                      <img
                        src={course.img}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                      {/* Badges on image */}
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#178F9E] text-white shadow-md">
                          {course.badge}
                        </span>
                        {course.isFree && (
                          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-600 text-white shadow-md">
                            100% Free
                          </span>
                        )}
                      </div>

                      <div className="absolute bottom-3 left-4 right-4 text-white text-xs flex items-center justify-between font-medium">
                        <span className="bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-md">
                          {course.target}
                        </span>
                        <div className="flex items-center gap-1 text-amber-300 font-bold bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-md">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span>{course.rating}</span>
                          <span className="text-gray-300 font-normal">({course.reviewsCount})</span>
                        </div>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#178F9E] transition-colors leading-snug mb-2">
                        {course.title}
                      </h3>

                      <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed mb-4">
                        {course.description}
                      </p>

                      {/* Subject tags */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {course.subjects.map((sub, i) => (
                          <span
                            key={i}
                            className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-[#F0F9FA] text-[#0F6F7C] border border-cyan-100"
                          >
                            {sub}
                          </span>
                        ))}
                      </div>

                      {/* Program stats */}
                      <div className="grid grid-cols-2 gap-2 py-3 border-y border-gray-100 text-xs text-gray-600">
                        <div className="flex items-center gap-1.5">
                          <BookOpen className="w-4 h-4 text-[#178F9E]" />
                          <span>{course.lessons}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Award className="w-4 h-4 text-[#178F9E]" />
                          <span>{course.tests}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-[#178F9E]" />
                          <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Users className="w-4 h-4 text-[#178F9E]" />
                          <span>{course.students}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="p-6 pt-0">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span className="text-[11px] text-gray-400 block font-medium">Batch Enrollment</span>
                        <span
                          className={`text-base font-extrabold ${
                            course.isFree ? "text-emerald-600" : "text-[#178F9E]"
                          }`}
                        >
                          {course.price}
                        </span>
                      </div>

                      <button
                        onClick={() => setActiveCourseModal(course)}
                        className="text-xs font-semibold text-[#0F6F7C] hover:text-[#178F9E] flex items-center gap-1 py-1"
                      >
                        Curriculum <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setActiveCourseModal(course)}
                        className="w-full py-2.5 px-3 rounded-xl border border-cyan-200 text-[#0F6F7C] hover:bg-cyan-50 text-xs font-bold transition text-center"
                      >
                        View Syllabus
                      </button>

                      <Link
                        href="/admission"
                        className="w-full py-2.5 px-3 rounded-xl bg-[#178F9E] hover:bg-[#0F6F7C] text-white text-xs font-bold transition text-center shadow-md shadow-[#178F9E]/20"
                      >
                        Enroll / Apply
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================= WHY LEARN AT VIGYAN ACADEMY ================= */}
      <section className="py-20 px-6 bg-white/70 border-y border-cyan-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#178F9E]">Academic Edge</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-3">
              Why Parents & Students Choose {brandName}
            </h2>
            <p className="text-gray-600">
              India's premier academic institution nurturing students with offline core subjects and free value-added courses.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "25+ Years Academic Legacy",
                desc: "Proven track record of mentoring top doctors, IITians, and state board rank holders.",
                icon: Award,
              },
              {
                title: "Dedicated Doubt Counters",
                desc: "Individual doubt clearance classes ensuring total conceptual clarity on every topic.",
                icon: CheckCircle2,
              },
              {
                title: "Smart Visual Classrooms",
                desc: "Audio-visual learning infrastructure with practical demonstrations and 3D visual models.",
                icon: Layers,
              },
              {
                title: "Hostel & Transport",
                desc: "AC accommodation, library study spaces, and safe GPS-enabled transportation.",
                icon: GraduationCap,
              },
            ].map((f, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-[#F8FCFD] border border-cyan-100 hover:shadow-md transition"
              >
                <div className="w-12 h-12 rounded-xl bg-[#178F9E]/10 flex items-center justify-center text-[#178F9E] mb-4">
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ADMISSION CTA ================= */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-cyan-900 via-[#0F6F7C] to-cyan-800 text-white rounded-3xl p-8 sm:p-14 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-16 -bottom-16 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />

          <div className="max-w-2xl relative z-10">
            <span className="text-xs uppercase font-bold tracking-widest text-cyan-300">
              New Academic Session Admissions Open
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-3 mb-4 leading-tight">
              Ready to Strengthen Your Fundamentals at {brandName}?
            </h2>
            <p className="text-cyan-100 text-sm sm:text-base leading-relaxed mb-8">
              Register online for admission, scholarship assessment tests, and batch counseling.
              Limited batch sizes ensure individual attention for every student.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/admission"
                className="px-8 py-3.5 rounded-full font-bold bg-[#46B7C3] hover:bg-[#389ea9] text-gray-900 transition shadow-lg shadow-black/20"
              >
                Apply for Admission
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3.5 rounded-full font-bold border-2 border-white/40 hover:bg-white/10 text-white transition flex items-center gap-2"
              >
                <PhoneCall className="w-4 h-4" />
                Contact Counselors
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}
      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#178F9E]">Answers</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "How can I enroll in offline classroom courses?",
                a: "You can apply directly online through our Admission page or visit the Vigyan Academy campus. Our academic counselors will guide you through batch timings, fee structures, and scholarship options.",
              },
              {
                q: "Are the Free Online Foundation courses accessible anytime?",
                a: "Yes! All free value-added courses and revision formula modules are completely accessible online at zero cost to help students strengthen their basic concepts.",
              },
              {
                q: "How are doubt-clearing sessions conducted?",
                a: "Apart from regular classroom hours, we offer daily 2-hour dedicated doubt counters where subject specialist faculties sit with students 1-on-1 to resolve homework and competitive queries.",
              },
              {
                q: "Does Vigyan Academy provide hostel and transport facilities?",
                a: "Yes, we provide hygienic, secure air-conditioned hostel facilities with personalized study library spaces, along with safe GPS-enabled bus transportation across all major routes.",
              },
            ].map((faq, i) => (
              <details
                key={i}
                className="group bg-white p-5 rounded-2xl border border-cyan-100 shadow-sm cursor-pointer [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex items-center justify-between text-base font-bold text-gray-900">
                  <span>{faq.q}</span>
                  <span className="p-1 rounded-lg bg-cyan-50 text-[#178F9E] group-open:rotate-180 transition-transform">
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </summary>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ================= COURSE DETAILS MODAL ================= */}
      <AnimatePresence>
        {activeCourseModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-gray-200 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between border-b pb-4 mb-6">
                <div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#178F9E] text-white">
                    {activeCourseModal.badge}
                  </span>
                  <h2 className="text-2xl font-bold text-gray-900 mt-2">
                    {activeCourseModal.title}
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    {activeCourseModal.target} • {activeCourseModal.duration}
                  </p>
                </div>
                <button
                  onClick={() => setActiveCourseModal(null)}
                  className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                <p className="text-sm text-gray-600 leading-relaxed">
                  {activeCourseModal.description}
                </p>

                {/* Quick metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-cyan-50/70 text-center">
                  <div>
                    <span className="text-xs text-gray-500">Lectures</span>
                    <p className="font-bold text-[#0F6F7C] text-sm">{activeCourseModal.lessons}</p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500">Tests</span>
                    <p className="font-bold text-[#0F6F7C] text-sm">{activeCourseModal.tests}</p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500">Rating</span>
                    <p className="font-bold text-[#0F6F7C] text-sm">★ {activeCourseModal.rating}</p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500">Batch Status</span>
                    <p className="font-bold text-[#178F9E] text-sm">{activeCourseModal.price}</p>
                  </div>
                </div>

                {/* Curriculum breakdown */}
                <div>
                  <h4 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#178F9E]" />
                    Program Highlights & Curriculum
                  </h4>
                  <ul className="space-y-2.5">
                    {activeCourseModal.curriculum?.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Modal Action footer */}
                <div className="border-t pt-5 flex items-center justify-between gap-4">
                  <button
                    onClick={() => setActiveCourseModal(null)}
                    className="px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-100 text-xs font-semibold"
                  >
                    Close
                  </button>

                  <Link
                    href="/admission"
                    className="px-6 py-2.5 rounded-xl bg-[#178F9E] hover:bg-[#0F6F7C] text-white text-xs font-bold transition shadow-lg shadow-[#178F9E]/25"
                  >
                    Apply for this Batch
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  );
}