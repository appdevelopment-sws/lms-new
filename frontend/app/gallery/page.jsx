"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
  PhoneCall,
  Image as ImageIcon,
  Video,
  Play,
  Loader2,
} from "lucide-react";
import TopBar from "../sections/TopBar";
import Nav from "../sections/Nav";
import Footer from "../sections/Footer";
import CardPatternOverlay from "../sections/landing/CardPatternOverlay";
import axiosInstance from "../utils/axiosinterceptor";
import { getMediaUrl } from "../utils/getAssetsUrl";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";
import { brandName } from "../contants";

const FALLBACK_GALLERY_ITEMS = [
  {
    _id: "fallback-1",
    category: "Classrooms & Labs",
    mediaType: "image",
    mediaUrl: "/images/class.png",
    title: "Interactive Classrooms",
    description:
      "Engaging classroom environments designed to encourage active participation, live discussions, and collaborative learning.",
  },
  {
    _id: "fallback-2",
    category: "Workshops & Mentors",
    mediaType: "image",
    mediaUrl: "/images/workshops.png",
    title: "Hands-on Workshops",
    description:
      "Practical weekend workshops that help students apply theoretical concepts to real-world case studies and tools.",
  },
  {
    _id: "fallback-3",
    category: "Classrooms & Labs",
    mediaType: "image",
    mediaUrl: "/images/smartLearning.png",
    title: "Smart Learning Studio",
    description:
      "Audio-visual digital classrooms and interactive smart boards engineered for deeper conceptual clarity.",
  },
  {
    _id: "fallback-4",
    category: "Workshops & Mentors",
    mediaType: "image",
    mediaUrl: "/images/instructor.png",
    title: "Expert Faculty & Mentors",
    description:
      "Learn directly from experienced educators and industry practitioners dedicated to small-batch mentorship.",
  },
  {
    _id: "fallback-5",
    category: "Career & Events",
    mediaType: "image",
    mediaUrl: "/images/team.png",
    title: "Team Collaboration",
    description:
      "Encouraging peer teamwork, hackathons, and group projects to build communication and leadership skills.",
  },
  {
    _id: "fallback-6",
    category: "Career & Events",
    mediaType: "image",
    mediaUrl: "/images/projects.png",
    title: "Practical Capstones",
    description:
      "Build portfolio-ready applications, dashboards, and assessments that demonstrate real skill mastery.",
  },
];

export default function GalleryPage() {
  const settings = usePlatformSettings();
  const displayBrand = settings.platformName || brandName;

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mediaFilter, setMediaFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Mouse-trail state for the Hero Stage
  const heroRef = useRef(null);
  const lastSpawnPos = useRef({ x: 0, y: 0 });
  const trailCounter = useRef(0);
  const [trailImages, setTrailImages] = useState([]);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        setLoading(true);
        const res = await axiosInstance.get("/gallery");
        if (res.data?.success && Array.isArray(res.data.items) && res.data.items.length > 0) {
          setItems(res.data.items);
        } else {
          setItems(FALLBACK_GALLERY_ITEMS);
        }
      } catch {
        setItems(FALLBACK_GALLERY_ITEMS);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  const resolveSrc = useCallback((url) => {
    if (!url) return "/images/class.png";
    if (url.startsWith("/images/")) return url;
    return getMediaUrl(url);
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((i) => i.category).filter(Boolean)));
    return ["All", ...unique];
  }, [items]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesType = mediaFilter === "all" || item.mediaType === mediaFilter;
      const matchesCat = categoryFilter === "All" || item.category === categoryFilter;
      return matchesType && matchesCat;
    });
  }, [items, mediaFilter, categoryFilter]);

  const handleHeroMouseMove = useCallback(
    (e) => {
      if (!heroRef.current || items.length === 0) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const dx = x - lastSpawnPos.current.x;
      const dy = y - lastSpawnPos.current.y;
      const dist = Math.hypot(dx, dy);

      if (dist < 85) return;
      lastSpawnPos.current = { x, y };

      const imagePool = items.filter(
        (i) => (i.mediaType === "image" && i.mediaUrl) || i.thumbnailUrl
      );
      if (imagePool.length === 0) return;
      const randomItem = imagePool[Math.floor(Math.random() * imagePool.length)];
      const src =
        randomItem.mediaType === "video" && randomItem.thumbnailUrl
          ? resolveSrc(randomItem.thumbnailUrl)
          : resolveSrc(randomItem.mediaUrl);

      const id = ++trailCounter.current;
      const rotation = (Math.random() - 0.5) * 18;

      setTrailImages((prev) => [
        ...prev.slice(-7),
        { id, x, y, src, title: randomItem.title, rotation },
      ]);

      setTimeout(() => {
        setTrailImages((prev) => prev.filter((t) => t.id !== id));
      }, 900);
    },
    [items, resolveSrc]
  );

  const activeItem =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0D133D] flex flex-col">
      <TopBar />
      <Nav sticky />

      {/* Hero Section with Interactive Mouse-Trail Animation */}
      <section
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        className="relative overflow-hidden min-h-[65vh] sm:min-h-[75vh] flex items-center justify-center bg-gradient-to-br from-[#0D133D] via-[#131C5A] to-[#0745F2] text-white py-24 sm:py-32 select-none"
      >
        <CardPatternOverlay />

        {/* Mouse-Trail Floating Images */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <AnimatePresence>
            {trailImages.map((trail) => (
              <motion.div
                key={trail.id}
                initial={{ opacity: 0, scale: 0.55, rotate: trail.rotation }}
                animate={{ opacity: 0.92, scale: 1, rotate: trail.rotation }}
                exit={{ opacity: 0, scale: 0.75, y: 18 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  left: trail.x - 100,
                  top: trail.y - 70,
                }}
                className="absolute w-[200px] h-[140px] rounded-2xl overflow-hidden border border-white/25 shadow-[0_24px_60px_rgba(0,0,0,0.55)] bg-slate-900"
              >
                <img
                  src={trail.src}
                  alt={trail.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pointer-events-none">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold tracking-wide uppercase mb-5">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Life at {displayBrand}</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl mx-auto">
            Campus, Classrooms &amp; Student Moments
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Explore our interactive learning studios, hands-on workshops, mentor sessions,
            and student achievements in photos and videos.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
          {/* Media Type Filter */}
          <div className="flex items-center gap-2">
            {[
              { key: "all", label: "All Media", icon: Sparkles },
              { key: "image", label: "Photos", icon: ImageIcon },
              { key: "video", label: "Videos", icon: Video },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = mediaFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setMediaFilter(tab.key)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#0745F2] text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  categoryFilter === cat
                    ? "bg-[#0D133D] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-24 text-slate-500">
            <Loader2 className="w-6 h-6 animate-spin mr-2 text-[#0745F2]" />
            <span>Loading gallery...</span>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-14 text-center">
            <ImageIcon className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <p className="text-lg font-bold text-slate-800">No items match this filter</p>
            <p className="text-sm text-slate-500 mt-1">
              Try switching between Photos, Videos, or All categories.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => {
              const src = resolveSrc(item.mediaUrl);
              const thumb = item.thumbnailUrl ? resolveSrc(item.thumbnailUrl) : "";
              return (
                <motion.div
                  key={item._id || idx}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.3) }}
                  onClick={() => setLightboxIndex(idx)}
                  className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                    {item.mediaType === "video" ? (
                      <>
                        <video
                          src={src}
                          poster={thumb || undefined}
                          muted
                          playsInline
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-slate-900/30 flex items-center justify-center">
                          <div className="w-14 h-14 rounded-full bg-white/95 text-[#0745F2] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                            <Play className="w-6 h-6 fill-current ml-0.5" />
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <img
                          src={src}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-end p-4">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-[#0D133D] text-xs font-semibold shadow">
                            <Eye className="w-3.5 h-3.5 text-[#0745F2]" />
                            View
                          </span>
                        </div>
                      </>
                    )}
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/90 text-[#0D133D] backdrop-blur-sm shadow-sm">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="text-base font-bold text-[#0D133D] group-hover:text-[#0745F2] transition-colors">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>

      {/* CTA Banner */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-3xl bg-gradient-to-r from-[#0D133D] to-[#0745F2] p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Want to experience our campus in person?
            </h2>
            <p className="mt-2 text-sm text-slate-200 max-w-xl">
              Book a free counseling session or visit our nearest center to meet our mentors.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/?enquire=1"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#0D133D] font-bold text-sm hover:bg-slate-100 transition-colors"
            >
              <span>Enquire Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative bg-black flex items-center justify-center max-h-[72vh]">
                {activeItem.mediaType === "video" ? (
                  <video
                    src={resolveSrc(activeItem.mediaUrl)}
                    poster={
                      activeItem.thumbnailUrl
                        ? resolveSrc(activeItem.thumbnailUrl)
                        : undefined
                    }
                    controls
                    autoPlay
                    className="w-full max-h-[72vh] object-contain"
                  />
                ) : (
                  <img
                    src={resolveSrc(activeItem.mediaUrl)}
                    alt={activeItem.title}
                    className="w-full max-h-[72vh] object-contain"
                  />
                )}

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((prev) =>
                          prev === 0 ? filteredItems.length - 1 : prev - 1
                        )
                      }
                      className="absolute left-3 p-2.5 rounded-full bg-black/50 text-white hover:bg-black/80 cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((prev) =>
                          prev === filteredItems.length - 1 ? 0 : prev + 1
                        )
                      }
                      className="absolute right-3 p-2.5 rounded-full bg-black/50 text-white hover:bg-black/80 cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-5 text-white">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  {activeItem.category}
                </span>
                <h3 className="text-lg font-bold mt-0.5">{activeItem.title}</h3>
                {activeItem.description && (
                  <p className="text-sm text-slate-300 mt-1">{activeItem.description}</p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
