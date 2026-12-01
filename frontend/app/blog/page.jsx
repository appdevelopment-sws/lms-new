"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Nav from "../sections/Nav";
import Footer from "../sections/Footer";
import { ArrowRight, BookOpen, Clock, Calendar, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import axiosInstance from "@/app/utils/axiosinterceptor";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";

export default function Blog() {
  const fallbackBlogs = [
    {
      _id: "1",
      title: "How to Build Real Projects That Impress Recruiters",
      category: "Development",
      excerpt: "Practical advice on creating portfolio-ready applications that demonstrate real skill and production standards.",
      content: "Building real-world applications requires understanding user workflows, database optimization, and scalable API architecture. Rather than building tutorial clones, focus on solving actual operational challenges such as student lifecycle tracking, attendance engines, or billing automation...",
      thumbnail: "/images/blog1.png",
      readTime: "5 min read",
      createdAt: "2026-05-15",
    },
    {
      _id: "2",
      title: "UI/UX Principles Every Software Engineer Should Master",
      category: "Design",
      excerpt: "Learn the core design fundamentals that make digital products intuitive, accessible, and high-converting.",
      content: "Great software is not just about clean code—it is about how easily end-users can navigate and achieve their goals without cognitive friction. From typographic hierarchy to deliberate contrast ratios, engineering and design must work in complete harmony...",
      thumbnail: "/images/blog2.png",
      readTime: "6 min read",
      createdAt: "2026-05-10",
    },
    {
      _id: "3",
      title: "How to Crack Technical & Campus Placement Interviews in 2026",
      category: "Career",
      excerpt: "Smart strategies to prepare for coding rounds, live aptitude evaluations, and technical rounds effectively.",
      content: "Campus hiring teams evaluate candidates on problem structuring, analytical clarity, and communication under pressure. Regular mock rounds, timed problem solving, and hands-on project reviews form the cornerstone of our college placement cell mentorship...",
      thumbnail: "/images/blog3.png",
      readTime: "7 min read",
      createdAt: "2026-04-20",
    },
    {
      _id: "4",
      title: "Why BCA & Cloud Computing is the Top Undergraduate Choice",
      category: "Technology",
      excerpt: "Explore the growing demand for software developers, cloud architects, and full-stack engineers in India.",
      content: "With corporate tech hubs expanding rapidly, graduates holding Bachelor of Computer Applications paired with hands-on skills in Python, JavaScript, and cloud infrastructure command premier entry-level packages...",
      thumbnail: "/images/blog4.png",
      readTime: "4 min read",
      createdAt: "2026-04-05",
    },
    {
      _id: "5",
      title: "Business Analytics & Leadership Strategies in Modern Enterprise",
      category: "Management",
      excerpt: "Stay ahead with data-driven decision frameworks and modern corporate marketing techniques.",
      content: "Undergraduate business administration (BBA) today encompasses financial modeling, data analytics, and digital brand positioning. Hands-on case studies prepare students for managerial roles from day one...",
      thumbnail: "/images/blog5.png",
      readTime: "5 min read",
      createdAt: "2026-03-22",
    },
    {
      _id: "6",
      title: "How to Maintain Academic Discipline & Excel in Competitive Tests",
      category: "Academics",
      excerpt: "Proven techniques to maintain study cadence, master NCERT fundamentals, and achieve top percentile scores.",
      content: "Consistency beats sporadic cramming every single time. By setting weekly milestones, reviewing OMR diagnostic heatmaps, and participating in regular doubt resolution clinics, students consistently secure dream ranks...",
      thumbnail: "/images/blog6.png",
      readTime: "3 min read",
      createdAt: "2026-03-12",
    },
  ];

  const [blogs, setBlogs] = useState(fallbackBlogs);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeArticle, setActiveArticle] = useState(null);
  const [articleDialogOpen, setArticleDialogOpen] = useState(false);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axiosInstance.get("/blogs?limit=50");
        if (res.data?.success && Array.isArray(res.data.blogs) && res.data.blogs.length > 0) {
          setBlogs(res.data.blogs);
        }
      } catch (err) {
        // keep fallback
      }
    };
    fetchBlogs();
  }, []);

  const categories = ["all", "Education", "Placements", "Technology", "Career", "Design", "Academics"];

  const filteredBlogs =
    selectedCategory === "all"
      ? blogs
      : blogs.filter(
          (b) =>
            b.category?.toLowerCase() === selectedCategory.toLowerCase() ||
            b.tags?.some((t) => t.toLowerCase() === selectedCategory.toLowerCase())
        );

  const openArticle = (blog) => {
    setActiveArticle(blog);
    setArticleDialogOpen(true);
  };

  return (
    <main className="min-h-screen bg-white text-[#0D133D] font-sans antialiased overflow-x-hidden">
      <Nav />

      {/* ================= HERO ================= */}
      <section className="relative pt-36 pb-20 px-6 sm:px-12 bg-[#0D133D] text-white overflow-hidden border-b-4 border-[#FFB800]">
        <div className="relative max-w-[1600px] mx-auto text-center sm:text-left">
          <Badge className="bg-[#FFB800] text-[#0D133D] font-black uppercase tracking-wider mb-4 px-3 py-1">
            Institutional Blog &amp; Insights
          </Badge>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight mb-4">
            Academic Insights &amp; Campus Chronicles.
          </h1>

          <p className="text-neutral-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Stay updated with corporate recruitment drives, technical seminars, examination strategies, and student achievements.
          </p>
        </div>
      </section>

      {/* ================= CATEGORY FILTER TABS ================= */}
      <section className="py-8 px-6 sm:px-12 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={selectedCategory === cat ? "default" : "outline"}
              onClick={() => setSelectedCategory(cat)}
              className={
                selectedCategory === cat
                  ? "bg-[#0D133D] text-[#FFB800] font-bold text-xs capitalize"
                  : "bg-white text-[#0D133D] border-neutral-300 font-medium text-xs capitalize"
              }
            >
              {cat}
            </Button>
          ))}
        </div>
      </section>

      {/* ================= BLOG ARTICLES GRID ================= */}
      <section className="py-16 px-6 sm:px-12 max-w-[1600px] mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogs.map((item) => {
            const blogThumb = item.thumbnail || item.img || "/images/blog1.png";
            const thumbUrl =
              blogThumb.startsWith("http") || blogThumb.startsWith("/")
                ? blogThumb
                : getMediaUrl(blogThumb);
            const dateStr = item.createdAt
              ? new Date(item.createdAt).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
              : item.date || "Recent";

            return (
              <Card
                key={item._id || item.id}
                className="rounded-2xl border-neutral-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-neutral-100 border-b border-neutral-200">
                    <img
                      src={thumbUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/images/blog1.png";
                      }}
                    />
                  </div>

                  <CardContent className="p-6">
                    <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                      <Badge variant="outline" className="text-[#0D133D] border-[#0D133D]/25 font-bold uppercase tracking-wider text-[10px]">
                        {item.category || "Education"}
                      </Badge>
                      <span className="flex items-center gap-1 font-medium">
                        <Clock className="w-3 h-3" />
                        {item.readTime || "5 min read"}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#0D133D] mb-3 leading-snug line-clamp-2 group-hover:text-[#B45309] transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-4 line-clamp-3">
                      {item.excerpt || (item.content ? item.content.substring(0, 140) + "..." : "")}
                    </p>
                  </CardContent>
                </div>

                <div className="px-6 pb-6 pt-0 border-t border-neutral-100 flex items-center justify-between mt-2">
                  <span className="text-xs text-neutral-500 font-medium">{dateStr}</span>
                  <button
                    onClick={() => openArticle(item)}
                    className="inline-flex items-center gap-1 text-xs font-black text-[#0D133D] hover:underline"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#F59E0B]" />
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* ================= ARTICLE READER DIALOG ================= */}
      <Dialog open={articleDialogOpen} onOpenChange={setArticleDialogOpen}>
        {activeArticle && (
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <div className="flex items-center gap-2 mb-2">
                <Badge className="bg-[#FFB800] text-[#0D133D] font-black uppercase text-[10px]">
                  {activeArticle.category || "Education"}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {activeArticle.readTime || "5 min read"}
                </span>
              </div>
              <DialogTitle className="text-2xl sm:text-3xl font-black text-[#0D133D] leading-snug">
                {activeArticle.title}
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground pt-1">
                Published by {activeArticle.author || "Academic Editorial Team"}
              </DialogDescription>
            </DialogHeader>

            <div className="py-4 space-y-4">
              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-neutral-100">
                <img
                  src={
                    activeArticle.thumbnail?.startsWith("http") || activeArticle.thumbnail?.startsWith("/")
                      ? activeArticle.thumbnail
                      : getMediaUrl(activeArticle.thumbnail || "/images/blog1.png")
                  }
                  alt={activeArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="text-sm leading-relaxed text-neutral-800 whitespace-pre-line pt-2">
                {activeArticle.content}
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>

      <Footer />
    </main>
  );
}
