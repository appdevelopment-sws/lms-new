"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  User,
  BookOpen,
  Share2,
  Sparkles,
} from "lucide-react";
import toast from "react-hot-toast";
import TopBar from "../../sections/TopBar";
import Nav from "../../sections/Nav";
import Footer from "../../sections/Footer";
import axiosInstance from "../../utils/axiosinterceptor";
import { getMediaUrl } from "../../utils/getAssetsUrl";
import "@/editor.css";

export default function BlogDetailClient({ slug, initialBlog }) {
  const [blog, setBlog] = useState(initialBlog || null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [loading, setLoading] = useState(!initialBlog);

  useEffect(() => {
    if (initialBlog) return;
    const fetchBlog = async () => {
      try {
        setLoading(true);
        const res = await axiosInstance.get(`/blogs/slug/${encodeURIComponent(slug)}`);
        if (res.data?.success && res.data.blog) {
          setBlog(res.data.blog);
        }
      } catch {
        setBlog(null);
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [slug, initialBlog]);

  useEffect(() => {
    const fetchRelated = async () => {
      try {
        const res = await axiosInstance.get("/blogs?limit=5");
        if (res.data?.success && Array.isArray(res.data.blogs)) {
          setRelatedBlogs(
            res.data.blogs.filter((b) => b.slug !== slug && b._id !== slug).slice(0, 4)
          );
        }
      } catch {
        // ignore
      }
    };
    fetchRelated();
  }, [slug]);

  const resolveThumb = (url) => {
    if (!url) return "/images/blog1.png";
    if (url.startsWith("http") || url.startsWith("/images/") || url.startsWith("data:")) {
      return url;
    }
    return getMediaUrl(url);
  };

  const handleShare = async () => {
    if (typeof window === "undefined") return;
    try {
      if (navigator.share) {
        await navigator.share({ title: blog?.title, url: window.location.href });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast.success("Article link copied!");
      }
    } catch {
      // cancelled
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0D133D] flex flex-col">
      <TopBar />
      <Nav sticky />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb / Top Bar */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#0745F2] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all articles</span>
          </Link>

          {blog && (
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:border-[#0745F2] hover:text-[#0745F2] transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
          )}
        </div>

        {loading ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-10 animate-pulse space-y-5">
            <div className="h-6 w-32 bg-slate-200 rounded-full" />
            <div className="h-10 w-3/4 bg-slate-200 rounded-xl" />
            <div className="aspect-[16/9] w-full bg-slate-200 rounded-2xl" />
            <div className="space-y-3 pt-4">
              <div className="h-4 w-full bg-slate-200 rounded" />
              <div className="h-4 w-5/6 bg-slate-200 rounded" />
              <div className="h-4 w-4/6 bg-slate-200 rounded" />
            </div>
          </div>
        ) : !blog ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
            <BookOpen className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h1 className="text-2xl font-bold text-slate-900">Article not found</h1>
            <p className="text-sm text-slate-500 mt-2">
              This article may have been moved or unpublished.
            </p>
            <Link
              href="/blog"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0745F2] text-white text-sm font-semibold"
            >
              Browse Blogs
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Main Article Column */}
            <article className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
              <div className="p-6 sm:p-10 pb-6">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#FFB800]/20 text-[#0D133D] text-xs font-extrabold uppercase tracking-wider">
                    {blog.category || "Education"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {blog.readTime || "5 min read"}
                  </span>
                  {blog.createdAt && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(blog.createdAt).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  )}
                </div>

                <h1 className="text-2xl sm:text-4xl lg:text-[2.6rem] font-black text-[#0D133D] leading-[1.15] tracking-tight">
                  {blog.title}
                </h1>

                {blog.excerpt && (
                  <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
                    {blog.excerpt}
                  </p>
                )}

                <div className="mt-5 pt-5 border-t border-slate-100 flex items-center gap-3 text-xs sm:text-sm text-slate-600 font-medium">
                  <div className="w-9 h-9 rounded-full bg-[#0745F2]/10 text-[#0745F2] flex items-center justify-center">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-[#0D133D]">
                      {blog.author || "Pramil Academy"}
                    </p>
                    <p className="text-xs text-slate-400">Published Author</p>
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-10">
                <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/70">
                  <img
                    src={resolveThumb(blog.thumbnail || blog.img)}
                    alt={blog.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="p-6 sm:p-10 pt-8">
                <div
                  className="ProseMirror text-base leading-relaxed text-slate-800 space-y-4"
                  dangerouslySetInnerHTML={{ __html: blog.content || "" }}
                />
              </div>
            </article>

            {/* Right Sticky Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              {/* CTA Card */}
              <div className="rounded-3xl bg-gradient-to-br from-[#0D133D] via-[#131C5A] to-[#0745F2] p-6 text-white shadow-md">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[11px] font-semibold uppercase tracking-wider mb-3">
                  <Sparkles className="w-3 h-3 text-amber-300" />
                  Free Counseling
                </span>
                <h2 className="text-xl font-extrabold leading-snug">
                  Ready to take the next step in your career?
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-slate-200 leading-relaxed">
                  Talk to our program advisors for personalized course guidance and demo classes.
                </p>
                <Link
                  href="/?enquire=1"
                  className="mt-5 inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white text-[#0D133D] font-bold text-sm hover:bg-slate-100 transition-colors"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Latest Articles */}
              {relatedBlogs.length > 0 && (
                <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm">
                  <h3 className="text-base font-extrabold text-[#0D133D] mb-4">
                    More Articles
                  </h3>
                  <div className="space-y-4">
                    {relatedBlogs.map((item) => (
                      <Link
                        key={item._id || item.slug}
                        href={`/blog/${encodeURIComponent(item.slug || item._id)}`}
                        className="group flex items-start gap-3.5"
                      >
                        <div className="w-20 h-14 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200/70">
                          <img
                            src={resolveThumb(item.thumbnail)}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#0745F2]">
                            {item.category || "Education"}
                          </span>
                          <h4 className="text-sm font-bold text-[#0D133D] line-clamp-2 group-hover:text-[#0745F2] transition-colors leading-snug">
                            {item.title}
                          </h4>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
