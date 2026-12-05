"use client";

import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  CheckCircle,
  XCircle,
  Calendar,
  Clock,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import RichTextEditor from "@/components/richTextEditor";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { blogService } from "@/services/blog.service";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    category: "Education",
    excerpt: "",
    content: "",
    author: "Pramil Academy",
    readTime: "5 min read",
    thumbnail: "/images/blog1.png",
    isPublished: true,
  });
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const res = await blogService.getAdminAll({ search });
      if (res?.success) {
        setBlogs(res.blogs || []);
      }
    } catch (err) {
      console.error("Error fetching admin blogs:", err);
      toast.error("Failed to load blogs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, [search]);

  const handleOpenCreate = () => {
    setEditingBlog(null);
    setFormData({
      title: "",
      category: "Education",
      excerpt: "",
      content: "",
      author: "Pramil Academy",
      readTime: "5 min read",
      thumbnail: "/images/blog1.png",
      isPublished: true,
    });
    setThumbnailFile(null);
    setPreviewUrl("");
    setDialogOpen(true);
  };

  const resolveThumb = (url) => {
    if (!url) return "";
    if (url.startsWith("http") || url.startsWith("/images/") || url.startsWith("data:")) {
      return url;
    }
    return getMediaUrl(url);
  };

  const handleOpenEdit = (blog) => {
    setEditingBlog(blog);
    setFormData({
      title: blog.title || "",
      category: blog.category || "Education",
      excerpt: blog.excerpt || "",
      content: blog.content || "",
      author: blog.author || "Pramil Academy",
      readTime: blog.readTime || "5 min read",
      thumbnail: blog.thumbnail || "",
      isPublished: blog.isPublished ?? true,
    });
    setThumbnailFile(null);
    setPreviewUrl(resolveThumb(blog.thumbnail || ""));
    setDialogOpen(true);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setThumbnailFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setPreviewUrl(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) {
      toast.error("Title and Content are required");
      return;
    }

    setSubmitting(true);
    try {
      if (editingBlog) {
        await blogService.update(editingBlog._id, formData, thumbnailFile);
        toast.success("Blog updated successfully");
      } else {
        await blogService.create(formData, thumbnailFile);
        toast.success("Blog published successfully");
      }
      setDialogOpen(false);
      fetchBlogs();
    } catch (err) {
      console.error("Error saving blog:", err);
      toast.error(err.response?.data?.message || "Failed to save blog");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this blog post?")) return;
    try {
      await blogService.delete(id);
      toast.success("Blog deleted successfully");
      fetchBlogs();
    } catch (err) {
      console.error("Error deleting blog:", err);
      toast.error("Failed to delete blog");
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#0D133D] tracking-tight">
            Blog &amp; Article Management
          </h1>
          <p className="text-sm text-muted-foreground">
            Create, edit, and publish blogs and campus announcements shown on the homepage and blog page.
          </p>
        </div>

        <Button
          onClick={handleOpenCreate}
          className="bg-[#0D133D] hover:bg-[#1E2768] text-[#FFB800] font-bold"
        >
          <Plus className="w-4 h-4 mr-1.5" />
          <span>Write New Blog</span>
        </Button>
      </div>

      {/* Filter and Search Bar */}
      <Card>
        <CardContent className="p-4 flex items-center gap-3">
          <Search className="w-4 h-4 text-muted-foreground shrink-0" />
          <Input
            placeholder="Search blogs by title or summary..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border-none shadow-none focus-visible:ring-0 text-sm"
          />
        </CardContent>
      </Card>

      {/* Blogs List */}
      {loading ? (
        <div className="text-center py-16 text-muted-foreground">
          Loading blogs...
        </div>
      ) : blogs.length === 0 ? (
        <Card className="text-center py-16">
          <CardContent className="space-y-3">
            <BookOpen className="w-12 h-12 text-[#0D133D]/30 mx-auto" />
            <h3 className="text-lg font-bold text-[#0D133D]">No Blogs Found</h3>
            <p className="text-sm text-muted-foreground max-w-sm mx-auto">
              Get started by publishing your first academic insight or placement announcement.
            </p>
            <Button onClick={handleOpenCreate} variant="secondary">
              Create First Blog
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((b) => (
            <Card key={b._id} className="overflow-hidden flex flex-col justify-between hover:shadow-md transition">
              <div>
                <div className="aspect-[16/10] bg-neutral-100 overflow-hidden relative">
                  <img
                    src={resolveThumb(b.thumbnail) || "/images/blog1.png"}
                    alt={b.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/images/blog1.png";
                    }}
                  />
                  <div className="absolute top-2.5 right-2.5">
                    <Badge
                      className={
                        b.isPublished
                          ? "bg-green-600 text-white font-bold"
                          : "bg-neutral-500 text-white font-bold"
                      }
                    >
                      {b.isPublished ? "Published" : "Draft"}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-5">
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                    <span className="font-extrabold uppercase text-[#0D133D]">
                      {b.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {b.readTime || "5 min"}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-[#0D133D] line-clamp-2 mb-2 leading-snug">
                    {b.title}
                  </h3>

                  <p className="text-xs text-neutral-600 line-clamp-3 leading-relaxed">
                    {b.excerpt ||
                      (b.content || "").replace(/<[^>]*>/g, "").substring(0, 120) + "..."}
                  </p>
                </CardContent>
              </div>

              <div className="p-5 pt-0 border-t flex items-center justify-between mt-3 text-xs">
                <span className="text-muted-foreground">
                  {new Date(b.createdAt).toLocaleDateString()}
                </span>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleOpenEdit(b)}
                    className="h-8 px-2.5 text-xs"
                  >
                    <Edit className="w-3.5 h-3.5 mr-1" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(b._id)}
                    className="h-8 px-2.5 text-xs"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Create / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent
          onInteractOutside={(e) => e.preventDefault()}
          className="w-[95vw] sm:max-w-5xl max-h-[92vh] overflow-y-auto"
        >
          <DialogHeader>
            <DialogTitle className="text-xl font-black text-[#0D133D]">
              {editingBlog ? "Edit Blog Article" : "Create New Blog Article"}
            </DialogTitle>
            <DialogDescription>
              Provide article title, category, featured thumbnail image, and content.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <div>
              <Label htmlFor="blogTitle">Blog Title *</Label>
              <Input
                id="blogTitle"
                required
                placeholder="e.g. Campus Placement Drive by Utkarsh Bank at Oxford"
                value={formData.title}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, title: e.target.value }))
                }
                className="mt-1"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="blogCategory">Category</Label>
                <select
                  id="blogCategory"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, category: e.target.value }))
                  }
                  className="w-full mt-1 h-10 px-3 rounded-md border text-sm bg-white"
                >
                  <option value="Education">Education</option>
                  <option value="Placements">Placements</option>
                  <option value="Technology">Technology</option>
                  <option value="Career Guidance">Career Guidance</option>
                  <option value="Campus News">Campus News</option>
                  <option value="Examination">Examination</option>
                </select>
              </div>

              <div>
                <Label htmlFor="readTime">Read Time</Label>
                <Input
                  id="readTime"
                  placeholder="e.g. 5 min read"
                  value={formData.readTime}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, readTime: e.target.value }))
                  }
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="excerpt">Short Excerpt / Summary</Label>
              <Textarea
                id="excerpt"
                rows={2}
                placeholder="Brief 1-2 sentence preview shown on card previews..."
                value={formData.excerpt}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, excerpt: e.target.value }))
                }
                className="mt-1 text-sm"
              />
            </div>

            <div>
              <Label htmlFor="content" className="mb-1.5 block">
                Full Article Content *
              </Label>
              <RichTextEditor
                value={formData.content}
                onChange={(html) =>
                  setFormData((prev) => ({ ...prev, content: html }))
                }
              />
            </div>

            {/* Thumbnail Upload or URL */}
            <div className="space-y-2 pt-2 border-t">
              <Label>Featured Thumbnail Image</Label>
              <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="max-w-xs"
                />
                <span className="text-xs text-muted-foreground">or image URL:</span>
                <Input
                  placeholder="/images/blog1.png"
                  value={formData.thumbnail}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, thumbnail: e.target.value }))
                  }
                  className="flex-1 text-xs"
                />
              </div>

              {previewUrl && (
                <div className="mt-2 w-32 aspect-[16/10] rounded border overflow-hidden">
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>

            {/* Publication Status Toggle */}
            <div className="flex items-center justify-between pt-2 border-t">
              <div>
                <Label className="font-bold text-[#0D133D]">Published Live</Label>
                <p className="text-xs text-muted-foreground">
                  Toggle whether this blog is publicly visible on the website.
                </p>
              </div>
              <Switch
                checked={formData.isPublished}
                onCheckedChange={(checked) =>
                  setFormData((prev) => ({ ...prev, isPublished: checked }))
                }
              />
            </div>

            <DialogFooter className="pt-4 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={submitting}
                className="bg-[#0D133D] hover:bg-[#1E2768] text-[#FFB800] font-bold"
              >
                {submitting ? "Saving..." : editingBlog ? "Update Blog" : "Publish Blog"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
