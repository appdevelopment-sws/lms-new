"use client";

import React, { useEffect, useState } from "react";
import {
  Plus,
  Trash2,
  Edit3,
  Image as ImageIcon,
  Video,
  Eye,
  EyeOff,
  Loader2,
  X,
  Upload,
  CheckCircle2,
} from "lucide-react";
import toast from "react-hot-toast";
import axiosInstance from "@/app/utils/axiosinterceptor";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";

const CATEGORIES = [
  "Classrooms & Labs",
  "Workshops & Mentors",
  "Career & Events",
  "Campus & Events",
  "Student Life",
];

const EMPTY_FORM = {
  title: "",
  description: "",
  category: "Classrooms & Labs",
  mediaType: "image",
  mediaUrl: "",
  thumbnailUrl: "",
  order: 0,
  isActive: true,
};

export default function AdminGalleryPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [filterType, setFilterType] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [mediaFile, setMediaFile] = useState(null);
  const [thumbFile, setThumbFile] = useState(null);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get("/gallery?all=true");
      if (res.data?.success) {
        setItems(res.data.items || []);
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to load gallery items");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setMediaFile(null);
    setThumbFile(null);
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title || "",
      description: item.description || "",
      category: item.category || "Classrooms & Labs",
      mediaType: item.mediaType || "image",
      mediaUrl: item.mediaUrl || "",
      thumbnailUrl: item.thumbnailUrl || "",
      order: item.order || 0,
      isActive: item.isActive ?? true,
    });
    setMediaFile(null);
    setThumbFile(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error("Please enter a title");
      return;
    }
    if (!editingId && !mediaFile && !form.mediaUrl.trim()) {
      toast.error("Please upload a file or provide a media URL");
      return;
    }

    try {
      setSaving(true);
      const fd = new FormData();
      fd.append("title", form.title.trim());
      fd.append("description", form.description.trim());
      fd.append("category", form.category);
      fd.append("mediaType", form.mediaType);
      fd.append("order", String(Number(form.order) || 0));
      fd.append("isActive", String(Boolean(form.isActive)));

      if (mediaFile) {
        fd.append("media", mediaFile);
      } else if (form.mediaUrl.trim()) {
        fd.append("mediaUrl", form.mediaUrl.trim());
      }

      if (thumbFile) {
        fd.append("thumbnail", thumbFile);
      } else if (form.thumbnailUrl.trim()) {
        fd.append("thumbnailUrl", form.thumbnailUrl.trim());
      }

      if (editingId) {
        await axiosInstance.put(`/gallery/${editingId}`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Gallery item updated");
      } else {
        await axiosInstance.post("/gallery", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Gallery item added");
      }

      setModalOpen(false);
      fetchItems();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to save gallery item");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this gallery item?")) return;
    try {
      await axiosInstance.delete(`/gallery/${id}`);
      toast.success("Gallery item deleted");
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to delete");
    }
  };

  const toggleActive = async (item) => {
    try {
      const fd = new FormData();
      fd.append("isActive", String(!item.isActive));
      await axiosInstance.put(`/gallery/${item._id}`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setItems((prev) =>
        prev.map((x) => (x._id === item._id ? { ...x, isActive: !x.isActive } : x))
      );
      toast.success(item.isActive ? "Hidden from public gallery" : "Visible in public gallery");
    } catch {
      toast.error("Failed to update status");
    }
  };

  const filtered = items.filter((item) =>
    filterType === "all" ? true : item.mediaType === filterType
  );

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gallery Management</h1>
          <p className="text-sm text-slate-500 mt-1">
            Upload photos and videos to showcase in the public /gallery page.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0745F2] hover:bg-[#0535C4] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Media</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        {[
          { key: "all", label: `All (${items.length})` },
          {
            key: "image",
            label: `Images (${items.filter((i) => i.mediaType === "image").length})`,
          },
          {
            key: "video",
            label: `Videos (${items.filter((i) => i.mediaType === "video").length})`,
          },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilterType(tab.key)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              filterType === tab.key
                ? "bg-[#0745F2] text-white"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20 text-slate-500">
          <Loader2 className="w-6 h-6 animate-spin mr-2" />
          <span>Loading gallery...</span>
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center">
          <ImageIcon className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <p className="text-slate-700 font-semibold">No gallery items yet</p>
          <p className="text-sm text-slate-500 mt-1">
            Click &ldquo;Add Media&rdquo; to upload your first photo or video.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => {
            const src = getMediaUrl(item.mediaUrl);
            const thumb = item.thumbnailUrl ? getMediaUrl(item.thumbnailUrl) : "";
            return (
              <div
                key={item._id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col"
              >
                <div className="relative aspect-video bg-slate-100 overflow-hidden">
                  {item.mediaType === "video" ? (
                    <video
                      src={src}
                      poster={thumb || undefined}
                      controls
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={src}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-900/75 text-white backdrop-blur-sm">
                    {item.mediaType === "video" ? (
                      <Video className="w-3.5 h-3.5" />
                    ) : (
                      <ImageIcon className="w-3.5 h-3.5" />
                    )}
                    {item.mediaType === "video" ? "Video" : "Photo"}
                  </span>
                  <span
                    className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold ${
                      item.isActive
                        ? "bg-emerald-500/90 text-white"
                        : "bg-slate-600/90 text-white"
                    }`}
                  >
                    {item.isActive ? "Active" : "Hidden"}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0745F2]">
                      {item.category}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mt-0.5 line-clamp-1">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <span className="text-xs text-slate-400">Order: {item.order ?? 0}</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleActive(item)}
                        title={item.isActive ? "Hide" : "Show"}
                        className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        {item.isActive ? (
                          <Eye className="w-4 h-4" />
                        ) : (
                          <EyeOff className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        title="Edit"
                        className="p-2 rounded-lg text-slate-500 hover:text-[#0745F2] hover:bg-blue-50 transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item._id)}
                        title="Delete"
                        className="p-2 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-slate-900">
                {editingId ? "Edit Gallery Item" : "Add Gallery Media"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Media Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: "image", label: "Photo / Image", icon: ImageIcon },
                    { value: "video", label: "Video", icon: Video },
                  ].map((opt) => {
                    const Icon = opt.icon;
                    const active = form.mediaType === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setForm((p) => ({ ...p, mediaType: opt.value }))}
                        className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                          active
                            ? "border-[#0745F2] bg-[#0745F2]/10 text-[#0745F2]"
                            : "border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="e.g. Annual Tech Fest 2026"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0745F2]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    list="gallery-category-suggestions"
                    value={form.category}
                    onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                    placeholder="e.g. Campus Life, Workshops..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0745F2]"
                  />
                  <datalist id="gallery-category-suggestions">
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={form.order}
                    onChange={(e) => setForm((p) => ({ ...p, order: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0745F2]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Upload {form.mediaType === "video" ? "Video" : "Image"} File
                </label>
                <label className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl border border-dashed border-slate-300 hover:border-[#0745F2] bg-slate-50 cursor-pointer text-sm text-slate-600">
                  <Upload className="w-4 h-4 text-[#0745F2]" />
                  <span>
                    {mediaFile
                      ? mediaFile.name
                      : `Choose ${form.mediaType === "video" ? "MP4/WebM" : "JPG/PNG/WebP"}`}
                  </span>
                  <input
                    type="file"
                    accept={form.mediaType === "video" ? "video/*" : "image/*"}
                    onChange={(e) => setMediaFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Or External Media URL
                </label>
                <input
                  type="text"
                  value={form.mediaUrl}
                  onChange={(e) => setForm((p) => ({ ...p, mediaUrl: e.target.value }))}
                  placeholder="https://... (optional if file uploaded)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0745F2]"
                />
              </div>

              {(mediaFile || form.mediaUrl) && (
                <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-100 aspect-video max-h-48 w-full">
                  {form.mediaType === "video" ? (
                    <video
                      src={
                        mediaFile
                          ? URL.createObjectURL(mediaFile)
                          : getMediaUrl(form.mediaUrl)
                      }
                      controls
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={
                        mediaFile
                          ? URL.createObjectURL(mediaFile)
                          : getMediaUrl(form.mediaUrl)
                      }
                      alt={form.title || "Preview"}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              )}

              {form.mediaType === "video" && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Video Thumbnail (Optional)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setThumbFile(e.target.files?.[0] || null)}
                    className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-slate-100 file:text-slate-700 file:font-semibold"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  placeholder="Short caption or context..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0745F2]"
                />
              </div>

              <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))}
                  className="rounded border-slate-300 text-[#0745F2] focus:ring-[#0745F2]"
                />
                <span>Visible on public gallery</span>
              </label>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0745F2] hover:bg-[#0535C4] text-white text-sm font-semibold disabled:opacity-60 cursor-pointer"
                >
                  {saving ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4" />
                  )}
                  <span>{editingId ? "Save Changes" : "Add to Gallery"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
