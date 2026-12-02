"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";
import { useSelector } from "react-redux";
import {
  Star,
  Clock,
  Users,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const DEFAULT_THUMBNAIL = "/images/smartLearning.png";

const formatDuration = (minutes = 0) => {
  const total = Math.max(0, Number(minutes) || 0);
  if (!total) return null;
  const hours = Math.floor(total / 60);
  const mins = total % 60;
  if (hours && mins) return `${hours}h ${mins}m`;
  if (hours) return `${hours}h`;
  return `${mins}m`;
};

const getLevelStyles = (level) => {
  switch (level?.toLowerCase()) {
    case "beginner":
      return "bg-emerald-500/95 text-white border-emerald-400/40";
    case "intermediate":
      return "bg-amber-500/95 text-white border-amber-400/40";
    case "advanced":
      return "bg-rose-500/95 text-white border-rose-400/40";
    default:
      return "bg-slate-800/90 text-white border-slate-600/40";
  }
};

const isImagePath = (val) =>
  typeof val === "string" &&
  (val.startsWith("/") || val.startsWith("http://") || val.startsWith("https://"));

const CategoryIcon = ({ icon }) => {
  if (!icon) return null;
  if (isImagePath(icon)) {
    return (
      <img
        src={getMediaUrl(icon)}
        alt=""
        className="h-3.5 w-3.5 shrink-0 rounded-full object-cover"
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />
    );
  }
  return <span className="shrink-0">{icon}</span>;
};

const CourseCard = ({ course, isEnrolled = false }) => {
  const {
    _id,
    title,
    description,
    thumbnail,
    price = 0,
    discountPrice,
    isFree,
    instructor,
    category,
    rating,
    enrolledUsers,
    totalDuration,
    duration,
    sections,
    level,
    slug,
  } = course;

  const { settings } = useSelector((state) => state.appSettings);
  const currencySymbol = settings?.currency?.symbol || "₹";

  const courseHref = `/user/courses/${_id}/${slug || _id}`;
  const isCourseFree = Boolean(isFree) || Number(price) === 0;
  const numericPrice = Number(price) || 0;
  const numericDiscount = Number(discountPrice) || 0;
  const hasDiscount =
    !isCourseFree && numericDiscount > 0 && numericDiscount < numericPrice;

  const displayPrice = hasDiscount ? numericDiscount : numericPrice;
  const discountPercentage = hasDiscount
    ? Math.round(((numericPrice - numericDiscount) / numericPrice) * 100)
    : 0;

  const durationLabel = formatDuration(totalDuration ?? duration);
  const lessonCount = Array.isArray(sections)
    ? sections.reduce((sum, s) => sum + (s?.lessons?.length || 0), 0)
    : 0;
  const learnersCount = Array.isArray(enrolledUsers) ? enrolledUsers.length : 0;
  const avgRating = Number(rating?.average || 0);
  const ratingCount = Number(rating?.count || 0);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0745F2]/35 hover:shadow-xl hover:shadow-blue-950/10 focus-within:ring-2 focus-within:ring-[#0745F2]">
      {/* Media */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
        <Image
          src={thumbnail ? getMediaUrl(thumbnail) : DEFAULT_THUMBNAIL}
          alt={title || "Course thumbnail"}
          unoptimized
          fill
          className="block object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = DEFAULT_THUMBNAIL;
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D133D]/70 via-[#0D133D]/10 to-transparent" />

        {/* Top Badges */}
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {isEnrolled && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600/95 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm backdrop-blur-sm">
                <CheckCircle2 className="h-3 w-3" />
                Enrolled
              </span>
            )}
            {discountPercentage > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFB800] px-2.5 py-1 text-[11px] font-extrabold text-[#0D133D] shadow-sm">
                <Sparkles className="h-3 w-3" />
                {discountPercentage}% OFF
              </span>
            )}
          </div>

          {level && (
            <span
              className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-bold capitalize shadow-sm backdrop-blur-sm ${getLevelStyles(
                level
              )}`}
            >
              {level}
            </span>
          )}
        </div>

        {/* Category Pill */}
        {category?.name && (
          <div className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)]">
            <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0D133D] shadow-sm backdrop-blur-sm">
              <CategoryIcon icon={category.icon} />
              <span className="truncate uppercase tracking-wide">
                {category.name}
              </span>
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        {/* Rating & Meta Row */}
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <div className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-0.5 font-semibold text-amber-700 border border-amber-200/70">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>{avgRating > 0 ? avgRating.toFixed(1) : "New"}</span>
            {ratingCount > 0 && (
              <span className="text-amber-600/80 font-normal">({ratingCount})</span>
            )}
          </div>

          <div className="flex items-center gap-3 font-medium">
            {lessonCount > 0 && (
              <span className="inline-flex items-center gap-1">
                <BookOpen className="h-3.5 w-3.5 text-[#0745F2]" />
                {lessonCount} {lessonCount === 1 ? "lesson" : "lessons"}
              </span>
            )}
            {durationLabel && (
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-[#0745F2]" />
                {durationLabel}
              </span>
            )}
            {learnersCount > 0 && (
              <span className="inline-flex items-center gap-1">
                <Users className="h-3.5 w-3.5 text-[#0745F2]" />
                {learnersCount}
              </span>
            )}
          </div>
        </div>

        {/* Title (stretched link for full-card clickability without nested links) */}
        <h3 className="mb-2 text-lg font-bold leading-snug text-[#0D133D] line-clamp-2 transition-colors group-hover:text-[#0745F2]">
          <Link
            href={courseHref}
            className="focus:outline-none after:absolute after:inset-0 after:content-['']"
          >
            {title}
          </Link>
        </h3>

        {/* Description */}
        <p className="mb-4 text-sm leading-relaxed text-slate-600 line-clamp-2">
          {description}
        </p>

        {/* Instructor */}
        {instructor?.name && (
          <div className="mt-auto mb-4 flex items-center gap-2.5">
            {instructor.profileImage ? (
              <img
                src={getMediaUrl(instructor.profileImage)}
                alt={instructor.name}
                className="h-8 w-8 rounded-full object-cover ring-2 ring-blue-100"
              />
            ) : (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0745F2] to-[#0D133D] text-xs font-bold text-white shadow-sm">
                {instructor.name.charAt(0).toUpperCase()}
              </div>
            )}
            <div className="min-w-0">
              <Link
                href={`/profile/${instructor._id}`}
                className="relative z-10 block truncate text-xs font-bold text-slate-800 hover:text-[#0745F2] transition-colors"
              >
                {instructor.name}
              </Link>
              <span className="block text-[11px] text-slate-400">Instructor</span>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div className="flex items-baseline gap-2">
            {isCourseFree ? (
              <span className="text-xl font-extrabold text-emerald-600">
                Free
              </span>
            ) : (
              <>
                <span className="text-xl font-extrabold text-[#0D133D]">
                  {currencySymbol}
                  {displayPrice.toLocaleString("en-IN")}
                </span>
                {hasDiscount && (
                  <span className="text-xs font-medium text-slate-400 line-through">
                    {currencySymbol}
                    {numericPrice.toLocaleString("en-IN")}
                  </span>
                )}
              </>
            )}
          </div>

          <span
            aria-hidden="true"
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold shadow-sm transition-all duration-200 ${
              isEnrolled
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200 group-hover:bg-emerald-600 group-hover:text-white"
                : isCourseFree
                ? "bg-emerald-600 text-white group-hover:bg-emerald-700"
                : "bg-[#0745F2] text-white group-hover:bg-[#0D133D]"
            }`}
          >
            {isEnrolled ? "Continue" : isCourseFree ? "Enroll Free" : "View Course"}
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </footer>
      </div>
    </article>
  );
};

export default CourseCard;
