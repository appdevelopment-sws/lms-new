"use client";

import { useSelector } from "react-redux";

export const DEFAULT_SETTINGS = {
  platformName: "Pramil Academy",
  tagline: "AICTE Approved · Premier Higher Education & Technology Institution",
  platformUrl: "https://pramilacademy.in",
  contactEmail: "Info@startupwebsupport.com",
  supportPhone: "+91 74794 99718",
  whatsappNumber: "+91 91555 78520",
  address: "3rd Floor, Parvati Tower, Phulwari Rd, Jagdeo Path, Patna, Bihar 800014",
  heroBanners: [
    "/images/sample-hero-banner.jpg",
    "/images/banner1.png",
    "/images/banner2.png",
  ],
  announcement: "ADMISSION OPEN 2026-27 | Apply Online for BCA, BBA, NEET & JEE Target Batches",
  aboutTitle: "About Pramil Academy",
  aboutDescription:
    "Pramil Academy, known as the top BCA and Management college in Patna, Bihar, was established as the best institution for professional and regular degree courses in Management and Information Technology. Affiliated with Patliputra University, we are committed to providing world-class education, top-tier campus placements, cutting-edge labs, and 1:15 personalized faculty mentorship.",
  aboutVideoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  branding: {
    logoUrl: "/images/logo.png",
    faviconUrl: "/favicon.ico",
    primaryColor: "#0D133D",
    secondaryColor: "#F59E0B",
    accentColor: "#7C3AED",
  },
  seo: {
    socialLinks: {
      facebook: "https://facebook.com",
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
      youtube: "https://youtube.com",
      whatsapp: "https://wa.me/917479499718",
    },
  },
};

export function usePlatformSettings() {
  const { settings, status } = useSelector((state) => state.appSettings || {});

  const current = settings && typeof settings === "object" && !Array.isArray(settings) ? settings : {};

  return {
    platformName: current.platformName || DEFAULT_SETTINGS.platformName,
    tagline: current.tagline || DEFAULT_SETTINGS.tagline,
    platformUrl: current.platformUrl || DEFAULT_SETTINGS.platformUrl,
    contactEmail: current.contactEmail || DEFAULT_SETTINGS.contactEmail,
    supportPhone: current.supportPhone || DEFAULT_SETTINGS.supportPhone,
    whatsappNumber: current.whatsappNumber || DEFAULT_SETTINGS.whatsappNumber,
    address: current.address || DEFAULT_SETTINGS.address,
    heroBanners:
      current.heroBanners && Array.isArray(current.heroBanners) && current.heroBanners.length > 0
        ? current.heroBanners
        : DEFAULT_SETTINGS.heroBanners,
    announcement: current.announcement || DEFAULT_SETTINGS.announcement,
    aboutTitle: current.aboutTitle || DEFAULT_SETTINGS.aboutTitle,
    currency: current.currency || { code: "INR", symbol: "₹", position: "prefix" },
    aboutDescription: current.aboutDescription || DEFAULT_SETTINGS.aboutDescription,
    aboutVideoUrl: current.aboutVideoUrl || DEFAULT_SETTINGS.aboutVideoUrl,
    branding: {
      logoUrl: current.branding?.logoUrl || DEFAULT_SETTINGS.branding.logoUrl,
      faviconUrl: current.branding?.faviconUrl || DEFAULT_SETTINGS.branding.faviconUrl,
      primaryColor: current.branding?.primaryColor || DEFAULT_SETTINGS.branding.primaryColor,
      secondaryColor: current.branding?.secondaryColor || DEFAULT_SETTINGS.branding.secondaryColor,
      accentColor: current.branding?.accentColor || DEFAULT_SETTINGS.branding.accentColor,
    },
    seo: {
      socialLinks: {
        facebook: current.seo?.socialLinks?.facebook || DEFAULT_SETTINGS.seo.socialLinks.facebook,
        twitter: current.seo?.socialLinks?.twitter || DEFAULT_SETTINGS.seo.socialLinks.twitter,
        linkedin: current.seo?.socialLinks?.linkedin || DEFAULT_SETTINGS.seo.socialLinks.linkedin,
        instagram: current.seo?.socialLinks?.instagram || DEFAULT_SETTINGS.seo.socialLinks.instagram,
        youtube: current.seo?.socialLinks?.youtube || DEFAULT_SETTINGS.seo.socialLinks.youtube,
        whatsapp: current.seo?.socialLinks?.whatsapp || DEFAULT_SETTINGS.seo.socialLinks.whatsapp,
      },
    },
    isLoading: status === "loading",
  };
}
