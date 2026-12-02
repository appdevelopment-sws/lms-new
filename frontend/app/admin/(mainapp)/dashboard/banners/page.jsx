"use client";

import React, { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Image as ImageIcon,
  ExternalLink,
  Link as LinkIcon,
  X,
  ArrowUpDown,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import axiosInstance from "@/app/utils/axiosinterceptor";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";

const EMPTY_BUTTON = {
  label: "",
  url: "",
  openInNewTab: false,
  variant: "primary",
};

const EMPTY_FORM = {
  title: "",
  subtitle: "",
  badgeText: "",
  order: 0,
  isActive: true,
  imageUrl: "",
  bannerLinkUrl: "",
  buttonPosition: "bottom-left",
  buttons: [{ ...EMPTY_BUTTON }],
};

export default function AdminBannersPage() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const fetchBanners = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get("/banners?all=true");
      if (res.data?.success) {
        setBanners(res.data.banners || []);
      }
    } catch (err) {
      toast.error("Failed to load banners");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const openCreateModal = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, buttons: [{ ...EMPTY_BUTTON }] });
    setImageFile(null);
    setImagePreview("");
    setModalOpen(true);
  };

  const openEditModal = (banner) => {
    setEditingId(banner._id);
    setForm({
      title: banner.title || "",
      subtitle: banner.subtitle || "",
      badgeText: banner.badgeText || "",
      order: banner.order ?? 0,
      isActive: banner.isActive !== false,
      imageUrl: banner.imageUrl || "",
      bannerLinkUrl: banner.bannerLinkUrl || "",
      buttonPosition: banner.buttonPosition || "bottom-left",
      buttons:
        Array.isArray(banner.buttons) && banner.buttons.length > 0
          ? banner.buttons.map((b) => ({
              label: b.label || "",
              url: b.url || "",
              openInNewTab: Boolean(b.openInNewTab),
              variant: b.variant || "primary",
            }))
          : [],
    });
    setImageFile(null);
    setImagePreview(banner.imageUrl ? getMediaUrl(banner.imageUrl) : "");
    setModalOpen(true);
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const addButtonRow = () => {
    setForm((prev) => ({
      ...prev,
      buttons: [...prev.buttons, { ...EMPTY_BUTTON }],
    }));
  };

  const removeButtonRow = (idx) => {
    setForm((prev) => ({
      ...prev,
      buttons: prev.buttons.filter((_, i) => i !== idx),
    }));
  };

  const updateButtonRow = (idx, field, value) => {
    setForm((prev) => ({
      ...prev,
      buttons: prev.buttons.map((btn, i) =>
        i === idx ? { ...btn, [field]: value } : btn
      ),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editingId && !imageFile && !form.imageUrl.trim()) {
      toast.error("Please upload a banner image or provide an image URL");
      return;
    }

    const validButtons = form.buttons.filter(
      (b) => b.label.trim() && b.url.trim()
    );

    const formData = new FormData();
    formData.append("title", form.title.trim());
    formData.append("subtitle", form.subtitle.trim());
    formData.append("badgeText", form.badgeText.trim());
    formData.append("order", String(Number(form.order) || 0));
    formData.append("isActive", String(Boolean(form.isActive)));
    formData.append("bannerLinkUrl", form.bannerLinkUrl.trim());
    formData.append("buttonPosition", form.buttonPosition || "bottom-left");
    formData.append("buttons", JSON.stringify(validButtons));

    if (imageFile) {
      formData.append("image", imageFile);
    } else if (form.imageUrl.trim()) {
      formData.append("imageUrl", form.imageUrl.trim());
    }

    setSaving(true);
    try {
      if (editingId) {
        await axiosInstance.put(`/banners/${editingId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Banner updated successfully");
      } else {
        await axiosInstance.post("/banners", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Banner created successfully");
      }
      setModalOpen(false);
      fetchBanners();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to save banner");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this banner?")) return;
    try {
      await axiosInstance.delete(`/banners/${id}`);
      toast.success("Banner deleted");
      fetchBanners();
    } catch {
      toast.error("Failed to delete banner");
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0D133D]">
            Hero Banners Management
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage landing page hero banners and configure custom action buttons
            and where each button opens.
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0D133D] text-white text-sm font-semibold hover:bg-[#1a2466] transition cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add New Banner
        </button>
      </div>

      {loading ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-500">
          Loading banners...
        </div>
      ) : banners.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center space-y-3">
          <ImageIcon className="w-10 h-10 text-slate-300 mx-auto" />
          <p className="text-slate-600 font-medium">No banners added yet</p>
          <p className="text-sm text-slate-400">
            Click &quot;Add New Banner&quot; to create your first hero banner with
            custom buttons.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {banners.map((banner) => (
            <div
              key={banner._id}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm flex flex-col"
            >
              <div className="relative h-44 bg-slate-100">
                <img
                  src={getMediaUrl(banner.imageUrl)}
                  alt={banner.title || "Banner"}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                      banner.isActive
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {banner.isActive ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5" />
                    )}
                    {banner.isActive ? "Active" : "Inactive"}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-white/90 text-[#0D133D]">
                    <ArrowUpDown className="w-3 h-3" />#{banner.order ?? 0}
                  </span>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  {banner.badgeText && (
                    <span className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded bg-[#FFB800]/20 text-[#0D133D]">
                      {banner.badgeText}
                    </span>
                  )}
                  <h3 className="font-bold text-[#0D133D] line-clamp-1">
                    {banner.title || "Untitled Banner"}
                  </h3>
                  {banner.subtitle && (
                    <p className="text-xs text-slate-500 line-clamp-2">
                      {banner.subtitle}
                    </p>
                  )}

                  {Array.isArray(banner.buttons) && banner.buttons.length > 0 && (
                    <div className="pt-2 space-y-1.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Configured Buttons ({banner.buttons.length})
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {banner.buttons.map((btn, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-md bg-slate-100 text-[#0D133D] border border-slate-200"
                            title={`Opens: ${btn.url} (${btn.openInNewTab ? "New Tab" : "Same Tab"})`}
                          >
                            {btn.label}
                            {btn.openInNewTab ? (
                              <ExternalLink className="w-3 h-3 text-slate-400" />
                            ) : (
                              <LinkIcon className="w-3 h-3 text-slate-400" />
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                  <button
                    onClick={() => openEditModal(banner)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#0D133D] bg-slate-100 hover:bg-slate-200 transition cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(banner._id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 transition cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 sticky top-0 bg-white z-10">
              <h2 className="text-lg font-bold text-[#0D133D]">
                {editingId ? "Edit Banner" : "Add New Banner"}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Image Upload */}
              <div className="space-y-2">
                <div>
                  <label className="block text-sm font-semibold text-[#0D133D]">
                    Banner Image *
                  </label>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Recommended dimensions:{" "}
                    <span className="font-semibold text-[#0D133D]">
                      1450 × 409 px
                    </span>{" "}
                    (16:5 widescreen ratio, JPG/PNG/WebP). Keeping this ratio
                    prevents cropping or zooming on desktop and mobile.
                  </p>
                </div>
                {imagePreview && (
                  <div className="relative h-44 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="block w-full text-sm text-slate-500 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#0D133D] file:text-white hover:file:bg-[#1a2466] cursor-pointer"
                  />
                  <input
                    type="text"
                    placeholder="Or paste image URL..."
                    value={form.imageUrl}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, imageUrl: e.target.value }));
                      if (!imageFile) setImagePreview(e.target.value);
                    }}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D133D]"
                  />
                </div>
              </div>

              {/* Text Content */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Badge Text (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. IT & Data Analytics Training"
                    value={form.badgeText}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, badgeText: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D133D]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Display Order
                    </label>
                    <input
                      type="number"
                      value={form.order}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, order: e.target.value }))
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D133D]"
                    />
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.isActive}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, isActive: e.target.checked }))
                        }
                        className="w-4 h-4 accent-[#0D133D]"
                      />
                      <span className="text-sm font-semibold text-[#0D133D]">
                        Active
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Headline Title (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Build Your Career in Data Analytics, AI/ML & Full Stack Development"
                  value={form.title}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, title: e.target.value }))
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D133D]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Subtitle (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Industry-focused training with real projects, expert mentors and 100% placement support."
                  value={form.subtitle}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, subtitle: e.target.value }))
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D133D]"
                />
              </div>

              {/* Buttons Configuration */}
              <div className="space-y-3 pt-2 border-t border-slate-200">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-[#0D133D]">
                      Banner Action Buttons
                    </h3>
                    <p className="text-xs text-slate-500">
                      Add buttons to this banner and choose where each click
                      opens.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={form.buttonPosition}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, buttonPosition: e.target.value }))
                      }
                      className="px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D133D]"
                      title="Button placement on banner"
                    >
                      <option value="bottom-left">Position: Bottom Left</option>
                      <option value="bottom-center">Position: Bottom Center</option>
                      <option value="bottom-right">Position: Bottom Right</option>
                      <option value="center-left">Position: Center Left</option>
                    </select>
                    <button
                      type="button"
                      onClick={addButtonRow}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FFB800] text-[#0D133D] hover:bg-[#e5a600] transition cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Button
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Whole Banner Click URL (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. /courses (makes entire banner clickable if no overlay buttons are needed)"
                    value={form.bannerLinkUrl}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, bannerLinkUrl: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D133D]"
                  />
                </div>

                {form.buttons.length === 0 ? (
                  <p className="text-xs text-slate-400 italic py-2">
                    No buttons configured for this banner.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {form.buttons.map((btn, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl border border-slate-200 bg-slate-50 space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-[#0D133D]">
                            Button #{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeButtonRow(idx)}
                            className="text-xs text-red-600 hover:underline cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            placeholder="Button Label (e.g. Explore Courses)"
                            value={btn.label}
                            onChange={(e) =>
                              updateButtonRow(idx, "label", e.target.value)
                            }
                            className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D133D]"
                          />
                          <input
                            type="text"
                            placeholder="Destination URL (e.g. /courses, #callback, https://...)"
                            value={btn.url}
                            onChange={(e) =>
                              updateButtonRow(idx, "url", e.target.value)
                            }
                            className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D133D]"
                          />
                        </div>
                        <div className="flex flex-wrap items-center gap-4">
                          <select
                            value={btn.variant}
                            onChange={(e) =>
                              updateButtonRow(idx, "variant", e.target.value)
                            }
                            className="px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D133D]"
                          >
                            <option value="primary">
                              Primary (Golden Yellow)
                            </option>
                            <option value="secondary">
                              Secondary (Navy)
                            </option>
                            <option value="outline">
                              Outline (White Border)
                            </option>
                          </select>
                          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={btn.openInNewTab}
                              onChange={(e) =>
                                updateButtonRow(
                                  idx,
                                  "openInNewTab",
                                  e.target.checked
                                )
                              }
                              className="w-3.5 h-3.5 accent-[#0D133D]"
                            />
                            Open in new tab
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#0D133D] text-white hover:bg-[#1a2466] disabled:opacity-50 cursor-pointer"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Banner"
                    : "Create Banner"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
