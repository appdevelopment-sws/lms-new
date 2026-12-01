"use client";
import React, { useEffect, useMemo, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import axiosInstance from "@/app/utils/axiosinterceptor";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { razorpayAdminService } from "@/services/admin/razorpay.service";
import { settingsAdminService } from "@/services/admin/settings.service";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";

function Masked({ value, visible = false }) {
  const masked = useMemo(
    () => (value ? "•".repeat(Math.max(6, Math.min(12, value.length))) : ""),
    [value]
  );
  return <span className="font-mono text-sm">{visible ? value : masked}</span>;
}

// Supported Currencies
const supportedCurrencies = {
  USD: { symbol: "$", position: "prefix" },
  EUR: { symbol: "€", position: "prefix" },
  INR: { symbol: "₹", position: "prefix" },
};

const Settings = () => {
  // Razorpay state
  const [rzpLoading, setRzpLoading] = useState(false);
  const [rzpSaving, setRzpSaving] = useState(false);
  const [rzp, setRzp] = useState({
    keyId: "",
    keySecret: "",
    webhookSecret: "",
  });

  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState("");
  const [bannerFiles, setBannerFiles] = useState([]);
  const [bannerPreviews, setBannerPreviews] = useState([]);
  const [newBannerUrl, setNewBannerUrl] = useState("");

  const handleBannerFilesChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setBannerFiles((prev) => [...prev, ...files]);
    const previews = files.map((file) => ({
      name: file.name,
      url: URL.createObjectURL(file),
    }));
    setBannerPreviews((prev) => [...prev, ...previews]);
    e.target.value = "";
  };

  const removePendingBanner = (idxToRemove) => {
    setBannerFiles((prev) => prev.filter((_, i) => i !== idxToRemove));
    setBannerPreviews((prev) => {
      const target = prev[idxToRemove];
      if (target?.url) URL.revokeObjectURL(target.url);
      return prev.filter((_, i) => i !== idxToRemove);
    });
  };

  const addHeroBanner = () => {
    if (!newBannerUrl.trim()) return;
    setBasicInfo((prev) => ({
      ...prev,
      heroBanners: [...(prev.heroBanners || []), newBannerUrl.trim()],
    }));
    setNewBannerUrl("");
  };

  const removeHeroBanner = (indexToRemove) => {
    setBasicInfo((prev) => ({
      ...prev,
      heroBanners: (prev.heroBanners || []).filter((_, i) => i !== indexToRemove),
    }));
  };

  const [basicInfo, setBasicInfo] = useState({
    platformName: "",
    tagline: "",
    platformUrl: "",
    contactEmail: "",
    supportPhone: "",
    whatsappNumber: "",
    address: "",
    heroBanners: [],
    announcement: "",
    aboutTitle: "",
    aboutDescription: "",
    branding: {
      logoUrl: "",
      faviconUrl: "",
      primaryColor: "#0D133D",
    },
    seo: {
      socialLinks: {
        facebook: "",
        instagram: "",
        youtube: "",
        linkedin: "",
      },
    },
  });

  const [activeRzp, setActiveRzp] = useState(null);
  const [showSecrets, setShowSecrets] = useState(false);

  // Feature toggles
  const [features, setFeatures] = useState({
    maintenanceMode: false,
    allowRegistrations: true,
    enableCoupons: true,
  });

  // Platform settings state
  const [settingsLoading, setSettingsLoading] = useState(false);
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [settings, setSettings] = useState({
    currency: { code: "USD", symbol: "$", position: "prefix" },
    commissionPercent: 15,
    taxPercent: 0,
    payoutThreshold: 50,
    defaultLanguage: "en",
  });

  useEffect(() => {
    const loadActive = async () => {
      setRzpLoading(true);
      try {
        const res = await razorpayAdminService.getActiveCredential();
        if (res?.success && res?.credential) {
          setActiveRzp(res.credential);
          setRzp((prev) => ({
            ...prev,
            keyId: res.credential.keyId || "",
            webhookSecret: res.credential.webhookSecret || "",
          }));
        }
      } catch {
        // no active creds
      } finally {
        setRzpLoading(false);
      }
    };
    const loadSettings = async () => {
      setSettingsLoading(true);
      try {
        const resp = await settingsAdminService.get();
        if (resp?.settings) {
          const s = resp.settings;
          setSettings({
            currency: {
              code: s.currency?.code || "USD",
              symbol: s.currency?.symbol || "$",
              position: s.currency?.position || "prefix",
            },
            commissionPercent: s.commissionPercent ?? 15,
            taxPercent: s.taxPercent ?? 0,
            payoutThreshold: s.payoutThreshold ?? 50,
            defaultLanguage: s.defaultLanguage || "en",
          });
          setBasicInfo({
            platformName: s.platformName || "",
            tagline: s.tagline || "",
            platformUrl: s.platformUrl || "",
            contactEmail: s.contactEmail || "",
            supportPhone: s.supportPhone || "",
            whatsappNumber: s.whatsappNumber || "",
            address: s.address || "",
            heroBanners: s.heroBanners || [],
            announcement: s.announcement || "",
            aboutTitle: s.aboutTitle || "",
            aboutDescription: s.aboutDescription || "",
            branding: {
              logoUrl: s.branding?.logoUrl || "",
              faviconUrl: s.branding?.faviconUrl || "",
              primaryColor: s.branding?.primaryColor || "#0D133D",
            },
            seo: {
              socialLinks: {
                facebook: s.seo?.socialLinks?.facebook || "",
                instagram: s.seo?.socialLinks?.instagram || "",
                youtube: s.seo?.socialLinks?.youtube || "",
                linkedin: s.seo?.socialLinks?.linkedin || "",
              },
            },
          });
          if (s.branding?.logoUrl) {
            setLogoPreview(s.branding.logoUrl);
          }
        }
      } finally {
        setSettingsLoading(false);
      }
    };
    loadActive();
    loadSettings();
  }, []);
  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogoFile(file);

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSaveRazorpay = async (e) => {
    e.preventDefault();
    if (!rzp.keyId || !rzp.keySecret) {
      toast.error("Please enter both Key ID and Key Secret");
      return;
    }
    setRzpSaving(true);
    try {
      const payload = {
        keyId: rzp.keyId.trim(),
        keySecret: rzp.keySecret.trim(),
        webhookSecret: rzp.webhookSecret?.trim() || undefined,
      };
      const res = await razorpayAdminService.addCredential(payload);
      if (res?.success) {
        setActiveRzp(res.credential);
        setRzp((prev) => ({ ...prev, keySecret: "" }));
        toast.success("Razorpay credentials saved and activated");
      } else {
        toast.error(res?.error || "Failed to save credentials");
      }
    } catch {
      toast.error("Failed to save credentials");
    } finally {
      setRzpSaving(false);
    }
  };
  const [basicSaving, setBasicSaving] = useState(false);

  const onSaveBasicInfo = async (e) => {
    e.preventDefault();
    setBasicSaving(true);
    try {
      const formData = new FormData();

      // Append all fields individually
      formData.append("platformName", basicInfo.platformName);
      formData.append("tagline", basicInfo.tagline || "");
      formData.append("platformUrl", basicInfo.platformUrl);
      formData.append("contactEmail", basicInfo.contactEmail);
      formData.append("supportPhone", basicInfo.supportPhone);
      formData.append("whatsappNumber", basicInfo.whatsappNumber || "");
      formData.append("address", basicInfo.address);
      formData.append("heroBanners", JSON.stringify(basicInfo.heroBanners || []));
      formData.append("announcement", basicInfo.announcement || "");
      formData.append("aboutTitle", basicInfo.aboutTitle || "");
      formData.append("aboutDescription", basicInfo.aboutDescription || "");
      formData.append("branding[logoUrl]", basicInfo.branding.logoUrl);
      formData.append("branding[faviconUrl]", basicInfo.branding.faviconUrl);
      formData.append("branding[primaryColor]", basicInfo.branding.primaryColor || "#0D133D");
      formData.append("seo[socialLinks][facebook]", basicInfo.seo?.socialLinks?.facebook || "");
      formData.append("seo[socialLinks][instagram]", basicInfo.seo?.socialLinks?.instagram || "");
      formData.append("seo[socialLinks][youtube]", basicInfo.seo?.socialLinks?.youtube || "");
      formData.append("seo[socialLinks][linkedin]", basicInfo.seo?.socialLinks?.linkedin || "");

      if (logoFile) {
        formData.append("logo", logoFile);
      }

      if (bannerFiles.length > 0) {
        bannerFiles.forEach((file) => {
          formData.append("banners", file);
        });
      }

      // Use axios directly
      const res = await axiosInstance.put("/settings", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (res.data?.settings) {
        // Update local state
        const updatedSettings = res.data.settings;
        setBasicInfo({
          platformName: updatedSettings.platformName,
          tagline: updatedSettings.tagline || "",
          platformUrl: updatedSettings.platformUrl,
          contactEmail: updatedSettings.contactEmail,
          supportPhone: updatedSettings.supportPhone,
          whatsappNumber: updatedSettings.whatsappNumber || "",
          address: updatedSettings.address,
          heroBanners: updatedSettings.heroBanners || [],
          announcement: updatedSettings.announcement || "",
          aboutTitle: updatedSettings.aboutTitle || "",
          aboutDescription: updatedSettings.aboutDescription || "",
          branding: {
            logoUrl: updatedSettings.branding?.logoUrl || "",
            faviconUrl: updatedSettings.branding?.faviconUrl || "",
            primaryColor: updatedSettings.branding?.primaryColor || "#0D133D",
          },
          seo: {
            socialLinks: {
              facebook: updatedSettings.seo?.socialLinks?.facebook || "",
              instagram: updatedSettings.seo?.socialLinks?.instagram || "",
              youtube: updatedSettings.seo?.socialLinks?.youtube || "",
              linkedin: updatedSettings.seo?.socialLinks?.linkedin || "",
            },
          },
        });

        if (updatedSettings.branding?.logoUrl) {
          setLogoPreview(updatedSettings.branding.logoUrl);
        }

        setLogoFile(null);
        bannerPreviews.forEach((p) => p?.url && URL.revokeObjectURL(p.url));
        setBannerFiles([]);
        setBannerPreviews([]);
        toast.success("Basic Info updated!");
      } else {
        toast.error("Failed to update basic info");
      }
    } catch (error) {
      console.error("Error saving basic info:", error);
      toast.error("Error saving basic info");
    } finally {
      setBasicSaving(false);
    }
  };
  const clearLogo = () => {
    setLogoFile(null);
    setLogoPreview(basicInfo.branding.logoUrl); // Revert to existing logo
  };
  const onSaveSettings = async (e) => {
    e.preventDefault();
    setSettingsSaving(true);
    try {
      // Create a new object with the settings, ensuring currency is a proper object
      const payload = {
        ...settings,
        // Ensure currency is an object with the expected properties
        currency: {
          code: settings.currency?.code || "USD",
          symbol: settings.currency?.symbol || "$",
          position: settings.currency?.position || "prefix",
        },
        commissionPercent: Number(settings.commissionPercent),
        taxPercent: Number(settings.taxPercent),
        payoutThreshold: Number(settings.payoutThreshold),
      };

      const res = await settingsAdminService.update(payload);
      if (res && (res.statusCode === 200 || res.message === 'Settings updated')) {
        toast.success("Settings saved successfully");
      } else {
        toast.error(res?.error || res?.message || "Failed to save settings");
      }
    } catch {
      toast.error("Failed to save settings");
    } finally {
      setSettingsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Manage your platform configuration.
        </p>
      </div>

      <Tabs defaultValue="basicInfo" className="w-full">
        <TabsList>
          {" "}
          <TabsTrigger value="basicInfo">Basic Info</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          {/* <TabsTrigger value="email">Email</TabsTrigger>
          <TabsTrigger value="site">Site</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger> */}
        </TabsList>

        {/* Payments Tab */}
        <TabsContent value="payments" className="mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Razorpay Card */}
            <Card>
              <CardHeader>
                <CardTitle>Razorpay Credentials</CardTitle>
                <CardDescription>Configure your Razorpay keys.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={onSaveRazorpay} className="space-y-4">
                  {/* Active Razorpay Info */}
                  {activeRzp ? (
                    <div className="rounded-md border p-3 text-sm">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="font-medium">Active Credential</p>
                          <p className="text-muted-foreground">
                            Key ID:{" "}
                            <Masked
                              value={activeRzp.keyId}
                              visible={showSecrets}
                            />
                          </p>
                          {activeRzp.updatedAt && (
                            <p className="text-muted-foreground">
                              Updated:{" "}
                              {new Date(activeRzp.updatedAt).toLocaleString()}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            id="show-secrets"
                            checked={showSecrets}
                            onCheckedChange={setShowSecrets}
                          />
                          <Label htmlFor="show-secrets">Show</Label>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-md border p-3 text-sm text-muted-foreground">
                      {rzpLoading
                        ? "Loading..."
                        : "No active Razorpay credential configured yet."}
                    </div>
                  )}

                  {/* Razorpay Inputs */}
                  <div className="grid gap-3">
                    <Label htmlFor="keyId">Key ID</Label>
                    <Input
                      id="keyId"
                      placeholder="rzp_test_********"
                      value={rzp.keyId}
                      onChange={(e) =>
                        setRzp((p) => ({ ...p, keyId: e.target.value }))
                      }
                    />
                  </div>

                  <div className="grid gap-3">
                    <Label htmlFor="keySecret">Key Secret</Label>
                    <Input
                      id="keySecret"
                      type="password"
                      placeholder="Enter key secret"
                      value={rzp.keySecret}
                      onChange={(e) =>
                        setRzp((p) => ({ ...p, keySecret: e.target.value }))
                      }
                    />
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <Button type="submit" disabled={rzpSaving}>
                      {rzpSaving ? "Saving..." : "Save & Activate"}
                    </Button>
                    {activeRzp && (
                      <p className="text-xs text-muted-foreground">
                        Saving creates a new credential and deactivates old
                        ones.
                      </p>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Commerce Settings Card */}
            <Card>
              <CardHeader>
                <CardTitle>Commerce Settings</CardTitle>
                <CardDescription>Currency and platform fees.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={onSaveSettings} className="space-y-4">
                  <div className="grid gap-3 sm:grid-cols-3">
                    {/* Currency Code Dropdown */}
                    <div className="grid gap-2">
                      <Label htmlFor="currencyCode">Currency</Label>
                      <select
                        id="currencyCode"
                        className="h-10 rounded-md border px-3 text-sm"
                        value={settings.currency.code}
                        onChange={(e) => {
                          const code = e.target.value;
                          const selected = supportedCurrencies[code];
                          setSettings((s) => ({
                            ...s,
                            currency: {
                              code,
                              symbol: selected.symbol,
                              position: selected.position,
                            },
                          }));
                        }}
                      >
                        {Object.keys(supportedCurrencies).map((code) => (
                          <option key={code} value={code}>
                            {code}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Symbol - auto-filled but editable */}
                    <div className="grid gap-2">
                      <Label htmlFor="currencySymbol">Symbol</Label>
                      <Input
                        id="currencySymbol"
                        value={settings.currency.symbol}
                        onChange={(e) =>
                          setSettings((s) => ({
                            ...s,
                            currency: { ...s.currency, symbol: e.target.value },
                          }))
                        }
                      />
                    </div>

                    {/* Position */}
                    <div className="grid gap-2">
                      <Label htmlFor="currencyPosition">Position</Label>
                      <select
                        id="currencyPosition"
                        className="h-10 rounded-md border px-3 text-sm"
                        value={settings.currency.position}
                        onChange={(e) =>
                          setSettings((s) => ({
                            ...s,
                            currency: {
                              ...s.currency,
                              position: e.target.value,
                            },
                          }))
                        }
                      >
                        <option value="prefix">Prefix</option>
                        <option value="suffix">Suffix</option>
                      </select>
                    </div>
                  </div>

                  {/* Fees */}
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div className="grid gap-2">
                      <Label htmlFor="commissionPercent">Commission %</Label>
                      <Input
                        id="commissionPercent"
                        type="number"
                        value={settings.commissionPercent}
                        onChange={(e) =>
                          setSettings((s) => ({
                            ...s,
                            commissionPercent: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="taxPercent">Tax %</Label>
                      <Input
                        id="taxPercent"
                        type="number"
                        value={settings.taxPercent}
                        onChange={(e) =>
                          setSettings((s) => ({
                            ...s,
                            taxPercent: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="payoutThreshold">Payout Threshold</Label>
                      <Input
                        id="payoutThreshold"
                        type="number"
                        value={settings.payoutThreshold}
                        onChange={(e) =>
                          setSettings((s) => ({
                            ...s,
                            payoutThreshold: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>

                  <Button type="submit" disabled={settingsSaving}>
                    {settingsSaving ? "Saving..." : "Save"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="basicInfo" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Platform Info</CardTitle>
              <CardDescription>
                Manage branding and contact details.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={onSaveBasicInfo} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="platformName">Platform / Brand Name</Label>
                    <Input
                      id="platformName"
                      value={basicInfo.platformName}
                      onChange={(e) =>
                        setBasicInfo((s) => ({
                          ...s,
                          platformName: e.target.value,
                        }))
                      }
                      placeholder="e.g. Pramil Academy Business College"
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="tagline">Tagline / Accreditation</Label>
                    <Input
                      id="tagline"
                      value={basicInfo.tagline}
                      onChange={(e) =>
                        setBasicInfo((s) => ({
                          ...s,
                          tagline: e.target.value,
                        }))
                      }
                      placeholder="e.g. AICTE Approved · Premier Higher Education"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="platformUrl">Website URL</Label>
                    <Input
                      id="platformUrl"
                      value={basicInfo.platformUrl}
                      onChange={(e) =>
                        setBasicInfo((s) => ({
                          ...s,
                          platformUrl: e.target.value,
                        }))
                      }
                      placeholder="https://yourdomain.com"
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="announcement">Top Bar Announcement</Label>
                    <Input
                      id="announcement"
                      value={basicInfo.announcement}
                      onChange={(e) =>
                        setBasicInfo((s) => ({
                          ...s,
                          announcement: e.target.value,
                        }))
                      }
                      placeholder="e.g. Admissions Open for Academic Session 2026-27"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="grid gap-2">
                    <Label htmlFor="contactEmail">Contact Email</Label>
                    <Input
                      id="contactEmail"
                      value={basicInfo.contactEmail}
                      onChange={(e) =>
                        setBasicInfo((s) => ({
                          ...s,
                          contactEmail: e.target.value,
                        }))
                      }
                      placeholder="info@example.com"
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="supportPhone">Call / Phone Number</Label>
                    <Input
                      id="supportPhone"
                      value={basicInfo.supportPhone}
                      onChange={(e) =>
                        setBasicInfo((s) => ({
                          ...s,
                          supportPhone: e.target.value,
                        }))
                      }
                      placeholder="+91 74794 99718"
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="whatsappNumber">WhatsApp Helpline</Label>
                    <Input
                      id="whatsappNumber"
                      value={basicInfo.whatsappNumber}
                      onChange={(e) =>
                        setBasicInfo((s) => ({
                          ...s,
                          whatsappNumber: e.target.value,
                        }))
                      }
                      placeholder="+91 91555 78520"
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="address">Official Campus Address</Label>
                  <Input
                    id="address"
                    value={basicInfo.address}
                    onChange={(e) =>
                      setBasicInfo((s) => ({ ...s, address: e.target.value }))
                    }
                    placeholder="3rd Floor, Parvati Tower, Phulwari Rd, Jagdeo Path, Patna, Bihar 800014"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2 pt-2 border-t">
                  <div className="grid gap-2 sm:col-span-2">
                    <Label htmlFor="aboutTitle">About Us Section Title</Label>
                    <Input
                      id="aboutTitle"
                      value={basicInfo.aboutTitle}
                      onChange={(e) =>
                        setBasicInfo((s) => ({
                          ...s,
                          aboutTitle: e.target.value,
                        }))
                      }
                      placeholder="About Pramil Academy Business College"
                    />
                  </div>

                  <div className="grid gap-2 sm:col-span-2">
                    <Label htmlFor="aboutDescription">About Us Story & Description</Label>
                    <textarea
                      id="aboutDescription"
                      rows={3}
                      className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      value={basicInfo.aboutDescription}
                      onChange={(e) =>
                        setBasicInfo((s) => ({
                          ...s,
                          aboutDescription: e.target.value,
                        }))
                      }
                      placeholder="Detailed background about courses, affiliation, faculty excellence, and campus amenities..."
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3 pt-2 border-t">
                  <div className="grid gap-2">
                    <Label htmlFor="fbLink">Facebook Link</Label>
                    <Input
                      id="fbLink"
                      value={basicInfo.seo?.socialLinks?.facebook || ""}
                      onChange={(e) =>
                        setBasicInfo((s) => ({
                          ...s,
                          seo: {
                            ...s.seo,
                            socialLinks: {
                              ...s.seo?.socialLinks,
                              facebook: e.target.value,
                            },
                          },
                        }))
                      }
                      placeholder="https://facebook.com/..."
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="instaLink">Instagram Link</Label>
                    <Input
                      id="instaLink"
                      value={basicInfo.seo?.socialLinks?.instagram || ""}
                      onChange={(e) =>
                        setBasicInfo((s) => ({
                          ...s,
                          seo: {
                            ...s.seo,
                            socialLinks: {
                              ...s.seo?.socialLinks,
                              instagram: e.target.value,
                            },
                          },
                        }))
                      }
                      placeholder="https://instagram.com/..."
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="ytLink">YouTube Link</Label>
                    <Input
                      id="ytLink"
                      value={basicInfo.seo?.socialLinks?.youtube || ""}
                      onChange={(e) =>
                        setBasicInfo((s) => ({
                          ...s,
                          seo: {
                            ...s.seo,
                            socialLinks: {
                              ...s.seo?.socialLinks,
                              youtube: e.target.value,
                            },
                          },
                        }))
                      }
                      placeholder="https://youtube.com/..."
                    />
                  </div>
                </div>

                {/* Updated Logo Upload Section */}
                <div className="grid gap-2">
                  <Label htmlFor="logo">Brand Logo</Label>
                  <div className="flex items-center gap-4">
                    <Input
                      id="logo"
                      type="file"
                      accept="image/*"
                      onChange={handleLogoChange}
                      className="max-w-sm"
                    />
                    {logoFile && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={clearLogo}
                      >
                        Clear
                      </Button>
                    )}
                  </div>

                  {/* Logo Preview */}
                  {(logoPreview || basicInfo.branding.logoUrl) && (
                    <div className="mt-2">
                      <p className="text-sm text-muted-foreground mb-2">
                        Logo Preview:
                      </p>
                      <img
                        src={
                          // If it's a data URL (local file preview), use it directly
                          // Otherwise, use getMediaUrl for server URLs
                          logoPreview && logoPreview.startsWith("data:")
                            ? logoPreview
                            : getMediaUrl(
                                logoPreview || basicInfo.branding.logoUrl
                              )
                        }
                        alt="Logo preview"
                        className="h-16 rounded border object-contain"
                      />
                    </div>
                  )}
                  {/* Existing logo URL field (optional - you can remove this if you only want file upload) */}
                  {/* <div className="mt-2 grid gap-2">
                    <Label
                      htmlFor="logoUrl"
                      className="text-xs text-muted-foreground"
                    >
                      Or enter logo URL:
                    </Label>
                    <Input
                      id="logoUrl"
                      placeholder="https://example.com/logo.png"
                      value={basicInfo.branding.logoUrl}
                      onChange={(e) =>
                        setBasicInfo((s) => ({
                          ...s,
                          branding: { ...s.branding, logoUrl: e.target.value },
                        }))
                      }
                      className="text-sm"
                    />
                  </div> */}
                </div>

                {/* Hero Banners Management */}
                <div className="grid gap-3 pt-4 border-t">
                  <div>
                    <Label className="text-sm font-semibold">Hero Slider Banners</Label>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Recommended dimensions: <span className="font-semibold text-foreground">1920 × 600 px</span> (16:5 widescreen ratio, JPG/PNG/WebP). Keeping this ratio prevents cropping or zooming on desktop and mobile.
                    </p>
                  </div>

                  {/* Direct File Upload */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-3.5 rounded-lg border border-dashed bg-neutral-50/70">
                    <div className="flex-1">
                      <Input
                        id="banner-upload"
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleBannerFilesChange}
                        className="cursor-pointer bg-white"
                      />
                    </div>
                    <span className="text-[11px] text-muted-foreground shrink-0">
                      1920 × 600 px (16:5) · Click Save Basic Info after selecting
                    </span>
                  </div>

                  {/* Pending Uploads Preview */}
                  {bannerPreviews.length > 0 && (
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-blue-600">
                        Ready to upload ({bannerPreviews.length}) — click &ldquo;Save Basic Info&rdquo; to publish:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                        {bannerPreviews.map((item, idx) => (
                          <div key={idx} className="relative rounded-lg overflow-hidden border border-blue-200 bg-blue-50/40 p-1">
                            <img
                              src={item.url}
                              alt={item.name}
                              className="w-full aspect-[16/5] object-cover rounded"
                            />
                            <div className="p-1 flex items-center justify-between text-xs">
                              <span className="truncate max-w-[150px] text-[10px] text-muted-foreground">
                                {item.name}
                              </span>
                              <button
                                type="button"
                                onClick={() => removePendingBanner(idx)}
                                className="text-red-500 hover:text-red-700 font-bold px-1.5 py-0.5 rounded text-xs"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Optional Manual URL Input */}
                  <div className="flex gap-2">
                    <Input
                      placeholder="Or paste image URL (e.g. /images/banner1.png)"
                      value={newBannerUrl}
                      onChange={(e) => setNewBannerUrl(e.target.value)}
                    />
                    <Button type="button" onClick={addHeroBanner} variant="secondary">
                      Add URL
                    </Button>
                  </div>

                  {basicInfo.heroBanners && basicInfo.heroBanners.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                      {basicInfo.heroBanners.map((bUrl, idx) => (
                        <div key={idx} className="relative group rounded-lg overflow-hidden border bg-neutral-50 p-1">
                          <img
                            src={bUrl.startsWith("http") || bUrl.startsWith("/") ? bUrl : getMediaUrl(bUrl)}
                            alt={`Banner ${idx + 1}`}
                            className="w-full aspect-[16/5] object-cover rounded"
                          />
                          <div className="p-1 flex items-center justify-between text-xs">
                            <span className="truncate max-w-[150px] font-mono text-[10px] text-muted-foreground">
                              {bUrl}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeHeroBanner(idx)}
                              className="text-red-500 hover:text-red-700 font-bold px-1.5 py-0.5 rounded text-xs"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground italic">
                      No custom banners added yet. The homepage will display default banners.
                    </p>
                  )}
                </div>

                <Button type="submit" disabled={basicSaving}>
                  {basicSaving ? "Saving..." : "Save Basic Info"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Email, Site, Features Tabs - unchanged */}
      </Tabs>
    </div>
  );
};

export default Settings;
