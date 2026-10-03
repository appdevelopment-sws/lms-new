"use client";

import React, { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  Search,
  FileText,
  Download,
  Eye,
  Trash2,
  CheckCircle,
  Clock,
  UserCheck,
  UserX,
  Phone,
  Mail,
  GraduationCap,
  Calendar,
  ExternalLink,
  X,
  RefreshCw,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CareerServices } from "@/services/career.service";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";
import { toast } from "sonner";

export default function AdminCareersPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Modals state
  const [selectedApp, setSelectedApp] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const res = await CareerServices.getAllApplications();
      const list = res?.data || [];
      setApplications(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load career applications.");
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    setIsUpdatingStatus(true);
    try {
      await CareerServices.updateStatus(id, newStatus);
      toast.success(`Application marked as ${newStatus}`);
      setApplications((prev) =>
        prev.map((app) => (app._id === id ? { ...app, status: newStatus } : app))
      );
      if (selectedApp && selectedApp._id === id) {
        setSelectedApp((prev) => ({ ...prev, status: newStatus }));
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to update status.");
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await CareerServices.deleteApplication(deleteTarget._id);
      toast.success("Application deleted successfully.");
      setApplications((prev) => prev.filter((a) => a._id !== deleteTarget._id));
      if (selectedApp && selectedApp._id === deleteTarget._id) {
        setSelectedApp(null);
      }
      setDeleteTarget(null);
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete application.");
    } finally {
      setIsDeleting(false);
    }
  };

  // Filtered applications
  const filteredApps = useMemo(() => {
    return applications.filter((app) => {
      const matchesSearch =
        (app.name || "").toLowerCase().includes(search.toLowerCase()) ||
        (app.email || "").toLowerCase().includes(search.toLowerCase()) ||
        (app.phone || "").toLowerCase().includes(search.toLowerCase()) ||
        (app.position || "").toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "all" ? true : app.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [applications, search, statusFilter]);

  // Status statistics
  const stats = useMemo(() => {
    const total = applications.length;
    const pending = applications.filter((a) => a.status === "pending").length;
    const shortlisted = applications.filter((a) => a.status === "shortlisted").length;
    const reviewed = applications.filter((a) => a.status === "reviewed").length;
    const rejected = applications.filter((a) => a.status === "rejected").length;
    return { total, pending, shortlisted, reviewed, rejected };
  }, [applications]);

  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            <Clock className="w-3 h-3" /> Pending
          </span>
        );
      case "reviewed":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
            <CheckCircle className="w-3 h-3" /> Reviewed
          </span>
        );
      case "shortlisted":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <UserCheck className="w-3 h-3" /> Shortlisted
          </span>
        );
      case "rejected":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
            <UserX className="w-3 h-3" /> Rejected
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-800">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="p-6 md:p-10 space-y-8">
      {/* ================= HEADER ================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-100 text-cyan-800">
              <Briefcase className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                Career Applications
              </h1>
              <p className="text-gray-500 text-sm mt-0.5">
                Review applicant profiles, qualifications, and downloaded resumes.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={fetchApplications}
            variant="outline"
            size="sm"
            className="gap-2 h-10 px-4 rounded-xl border-gray-300 hover:bg-gray-100"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* ================= STATS CARDS ================= */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <Card className="rounded-2xl border border-gray-200/80 shadow-sm bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Total Applicants
              </p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">{stats.total}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-cyan-50 flex items-center justify-center text-cyan-700">
              <Briefcase className="w-6 h-6" />
            </div>
          </div>
        </Card>

        <Card className="rounded-2xl border border-amber-200/60 shadow-sm bg-amber-50/40 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-amber-700 uppercase tracking-wider">
                Pending Review
              </p>
              <h3 className="text-3xl font-bold text-amber-900 mt-1">{stats.pending}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700">
              <Clock className="w-6 h-6" />
            </div>
          </div>
        </Card>

        <Card className="rounded-2xl border border-emerald-200/60 shadow-sm bg-emerald-50/40 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">
                Shortlisted
              </p>
              <h3 className="text-3xl font-bold text-emerald-900 mt-1">{stats.shortlisted}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700">
              <UserCheck className="w-6 h-6" />
            </div>
          </div>
        </Card>

        <Card className="rounded-2xl border border-rose-200/60 shadow-sm bg-rose-50/40 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-rose-700 uppercase tracking-wider">
                Rejected
              </p>
              <h3 className="text-3xl font-bold text-rose-900 mt-1">{stats.rejected}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-rose-100 flex items-center justify-center text-rose-700">
              <UserX className="w-6 h-6" />
            </div>
          </div>
        </Card>
      </div>

      {/* ================= SEARCH & STATUS FILTER ================= */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Status Pills */}
        <div className="flex items-center gap-1.5 p-1 bg-gray-100 rounded-xl overflow-x-auto">
          {[
            { id: "all", label: "All" },
            { id: "pending", label: "Pending" },
            { id: "reviewed", label: "Reviewed" },
            { id: "shortlisted", label: "Shortlisted" },
            { id: "rejected", label: "Rejected" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                statusFilter === tab.id
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <Input
            placeholder="Search candidate, role, phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 h-10 rounded-xl border-gray-200 bg-white"
          />
        </div>
      </div>

      {/* ================= TABLE CARD ================= */}
      <Card className="rounded-2xl border border-gray-200/90 shadow-sm overflow-hidden bg-white">
        <CardContent className="p-0">
          {loading ? (
            <div className="p-16 text-center text-gray-500 flex flex-col items-center justify-center gap-3">
              <div className="w-8 h-8 border-3 border-cyan-600 border-t-transparent rounded-full animate-spin" />
              <p className="text-sm font-medium">Loading applications...</p>
            </div>
          ) : filteredApps.length === 0 ? (
            <div className="p-16 text-center text-gray-500">
              <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h4 className="text-lg font-bold text-gray-800">No applications found</h4>
              <p className="text-sm text-gray-500 mt-1">
                {search || statusFilter !== "all"
                  ? "Try changing your search or filter criteria."
                  : "Applications submitted on the career page will appear here."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-gray-50/80">
                  <TableRow>
                    <TableHead className="font-semibold text-gray-700">Applicant</TableHead>
                    <TableHead className="font-semibold text-gray-700">Position & Exp</TableHead>
                    <TableHead className="font-semibold text-gray-700">Resume</TableHead>
                    <TableHead className="font-semibold text-gray-700">Applied Date</TableHead>
                    <TableHead className="font-semibold text-gray-700">Status</TableHead>
                    <TableHead className="text-right font-semibold text-gray-700">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredApps.map((app) => {
                    const resumeUrl = getMediaUrl(app.resume);
                    return (
                      <TableRow key={app._id} className="hover:bg-gray-50/60 transition">
                        {/* Name & Contact */}
                        <TableCell>
                          <div>
                            <p className="font-bold text-gray-900 text-sm">{app.name}</p>
                            <div className="flex flex-col gap-0.5 text-xs text-gray-500 mt-1">
                              <span className="flex items-center gap-1.5">
                                <Mail className="w-3 h-3 text-gray-400" />
                                <a href={`mailto:${app.email}`} className="hover:text-cyan-700 hover:underline">
                                  {app.email}
                                </a>
                              </span>
                              <span className="flex items-center gap-1.5">
                                <Phone className="w-3 h-3 text-gray-400" />
                                <a href={`tel:${app.phone}`} className="hover:text-cyan-700 hover:underline">
                                  {app.phone}
                                </a>
                              </span>
                            </div>
                          </div>
                        </TableCell>

                        {/* Position & Exp */}
                        <TableCell>
                          <div>
                            <span className="font-semibold text-gray-900 text-sm block">
                              {app.position}
                            </span>
                            <span className="text-xs text-gray-500">
                              {app.experience || "Fresher"}
                              {app.qualification ? ` • ${app.qualification}` : ""}
                            </span>
                          </div>
                        </TableCell>

                        {/* Resume File */}
                        <TableCell>
                          {app.resume ? (
                            <a
                              href={resumeUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-50 hover:bg-cyan-100 text-cyan-800 text-xs font-semibold border border-cyan-200 transition"
                            >
                              <FileText className="w-3.5 h-3.5 text-cyan-700" />
                              View CV
                              <ExternalLink className="w-3 h-3 opacity-60" />
                            </a>
                          ) : (
                            <span className="text-xs text-gray-400 italic">No resume</span>
                          )}
                        </TableCell>

                        {/* Date */}
                        <TableCell className="text-xs text-gray-600 whitespace-nowrap">
                          {app.createdAt ? new Date(app.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }) : "N/A"}
                        </TableCell>

                        {/* Status */}
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getStatusBadge(app.status)}
                            <select
                              value={app.status}
                              disabled={isUpdatingStatus}
                              onChange={(e) => handleStatusChange(app._id, e.target.value)}
                              className="text-xs border border-gray-200 rounded-md py-1 px-1.5 bg-white text-gray-700 focus:outline-none focus:border-cyan-600 cursor-pointer"
                              title="Quick change status"
                            >
                              <option value="pending">Pending</option>
                              <option value="reviewed">Reviewed</option>
                              <option value="shortlisted">Shortlisted</option>
                              <option value="rejected">Rejected</option>
                            </select>
                          </div>
                        </TableCell>

                        {/* Action buttons */}
                        <TableCell className="text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-1.5">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setSelectedApp(app)}
                              className="h-8 w-8 p-0 rounded-lg text-gray-600 hover:text-cyan-700 hover:bg-cyan-50"
                              title="View full details"
                            >
                              <Eye className="w-4 h-4" />
                            </Button>

                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setDeleteTarget(app)}
                              className="h-8 w-8 p-0 rounded-lg text-gray-600 hover:text-rose-600 hover:bg-rose-50"
                              title="Delete application"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* ================= DETAILS MODAL / DIALOG ================= */}
      <AnimatePresence>
        {selectedApp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-gray-200 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between border-b pb-4 mb-6">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl font-bold text-gray-900">{selectedApp.name}</h2>
                    {getStatusBadge(selectedApp.status)}
                  </div>
                  <p className="text-sm font-semibold text-cyan-800 mt-1">
                    Applied for: {selectedApp.position}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedApp(null)}
                  className="p-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Contact grid */}
                <div className="grid sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-gray-50">
                  <div>
                    <span className="text-xs text-gray-500 font-medium">Email Address</span>
                    <p className="text-sm font-semibold text-gray-900 mt-0.5">
                      <a href={`mailto:${selectedApp.email}`} className="hover:text-cyan-700 underline">
                        {selectedApp.email}
                      </a>
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 font-medium">Phone Number</span>
                    <p className="text-sm font-semibold text-gray-900 mt-0.5">
                      <a href={`tel:${selectedApp.phone}`} className="hover:text-cyan-700 underline">
                        {selectedApp.phone}
                      </a>
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 font-medium">Experience Level</span>
                    <p className="text-sm font-semibold text-gray-900 mt-0.5">
                      {selectedApp.experience || "Fresher"}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 font-medium">Qualification</span>
                    <p className="text-sm font-semibold text-gray-900 mt-0.5">
                      {selectedApp.qualification || "Not provided"}
                    </p>
                  </div>
                </div>

                {/* Application Message */}
                <div>
                  <h4 className="text-sm font-bold text-gray-900 mb-2">Cover Note / Message</h4>
                  <div className="p-4 rounded-2xl bg-cyan-50/60 border border-cyan-100 text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {selectedApp.message ? selectedApp.message : "No cover message provided by applicant."}
                  </div>
                </div>

                {/* Resume section */}
                <div>
                  <h4 className="text-sm font-bold text-gray-900 mb-2">Resume / CV File</h4>
                  {selectedApp.resume ? (
                    <div className="flex items-center justify-between p-4 rounded-2xl border border-gray-200 bg-white">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-cyan-100 text-cyan-800 flex items-center justify-center">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">
                            {selectedApp.resumeOriginalName || "Resume Document"}
                          </p>
                          <p className="text-xs text-gray-500">PDF / Document attachment</p>
                        </div>
                      </div>

                      <a
                        href={getMediaUrl(selectedApp.resume)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-700 hover:bg-cyan-800 text-white text-xs font-semibold transition"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Open / Download
                      </a>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 italic">No resume attached.</p>
                  )}
                </div>

                {/* Status action footer */}
                <div className="border-t pt-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 font-semibold">Change Status:</span>
                    <div className="flex items-center gap-1.5">
                      {["pending", "reviewed", "shortlisted", "rejected"].map((s) => (
                        <button
                          key={s}
                          onClick={() => handleStatusChange(selectedApp._id, s)}
                          className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize border transition ${
                            selectedApp.status === s
                              ? "bg-gray-900 text-white border-gray-900"
                              : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    onClick={() => setSelectedApp(null)}
                    className="rounded-xl px-5 text-sm"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ================= DELETE CONFIRMATION MODAL ================= */}
      <AnimatePresence>
        {deleteTarget && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-200 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Delete Application?</h3>
              <p className="text-sm text-gray-500 mt-2">
                Are you sure you want to permanently delete the application of{" "}
                <span className="font-semibold text-gray-800">{deleteTarget.name}</span>? This will also remove their uploaded resume from the server.
              </p>

              <div className="flex items-center justify-center gap-3 mt-6">
                <Button
                  variant="outline"
                  onClick={() => setDeleteTarget(null)}
                  disabled={isDeleting}
                  className="rounded-xl px-5"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="rounded-xl px-5 bg-rose-600 hover:bg-rose-700 text-white font-semibold"
                >
                  {isDeleting ? "Deleting..." : "Delete Permanently"}
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
