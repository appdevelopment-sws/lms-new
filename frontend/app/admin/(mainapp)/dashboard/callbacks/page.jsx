"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PhoneCall,
  Phone,
  Mail,
  Search,
  Eye,
  Trash2,
  CheckCircle2,
  Clock,
  RefreshCw,
  BookOpen,
  Calendar,
  X,
  MessageSquare,
  UserCheck,
  Save,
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
import { ContactServices } from "@/services/contact.service";
import { toast } from "sonner";

const STATUS_META = {
  pending: {
    label: "Pending",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
  },
  contacted: {
    label: "Contacted",
    badge: "bg-blue-50 text-[#0745F2] border-blue-200",
    dot: "bg-[#0745F2]",
  },
  resolved: {
    label: "Resolved",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-500",
  },
};

function getProgramLabel(item) {
  if (item?.program) return item.program;
  if (item?.subject?.startsWith("Callback Request - ")) {
    return item.subject.replace("Callback Request - ", "").trim();
  }
  return item?.subject || "General Inquiry";
}

function getDisplayEmail(email) {
  if (!email || email.endsWith("@applicant.lms")) return null;
  return email;
}

export default function AdminCallbacksPage() {
  const [callbacks, setCallbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [selectedItem, setSelectedItem] = useState(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [savingUpdate, setSavingUpdate] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchCallbacks = async () => {
    setLoading(true);
    try {
      const res = await ContactServices.getContact({ type: "callback" });
      const list = res?.data || [];
      setCallbacks(Array.isArray(list) ? list : []);
    } catch (error) {
      console.error("Failed to fetch callback requests:", error);
      toast.error("Failed to load callback requests.");
      setCallbacks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCallbacks();
  }, []);

  const openModal = (item) => {
    setSelectedItem(item);
    setNotesDraft(item?.notes || "");
  };

  const handleUpdate = async (id, nextStatus, nextNotes) => {
    setSavingUpdate(true);
    try {
      const payload = {};
      if (nextStatus) payload.status = nextStatus;
      if (nextNotes !== undefined) payload.notes = nextNotes;

      const res = await ContactServices.updateContactStatus(id, payload);
      const updated = res?.data;

      setCallbacks((prev) =>
        prev.map((item) =>
          item._id === id
            ? {
                ...item,
                ...(updated || {}),
                status: nextStatus || item.status,
                notes: nextNotes !== undefined ? nextNotes : item.notes,
              }
            : item
        )
      );

      if (selectedItem && selectedItem._id === id) {
        setSelectedItem((prev) => ({
          ...prev,
          ...(updated || {}),
          status: nextStatus || prev.status,
          notes: nextNotes !== undefined ? nextNotes : prev.notes,
        }));
      }

      toast.success(
        nextStatus ? `Marked as ${nextStatus}` : "Advisor notes saved"
      );
    } catch (error) {
      console.error("Failed to update callback:", error);
      toast.error("Failed to update callback request.");
    } finally {
      setSavingUpdate(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await ContactServices.deleteContact(deleteTarget._id);
      setCallbacks((prev) => prev.filter((item) => item._id !== deleteTarget._id));
      if (selectedItem && selectedItem._id === deleteTarget._id) {
        setSelectedItem(null);
      }
      setDeleteTarget(null);
      toast.success("Callback request deleted.");
    } catch (error) {
      console.error("Delete failed:", error);
      toast.error("Failed to delete callback request.");
    } finally {
      setDeleting(false);
    }
  };

  const stats = useMemo(() => {
    const counts = { total: callbacks.length, pending: 0, contacted: 0, resolved: 0 };
    callbacks.forEach((c) => {
      const st = c.status || "pending";
      if (counts[st] !== undefined) counts[st] += 1;
    });
    return counts;
  }, [callbacks]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return callbacks.filter((item) => {
      const st = item.status || "pending";
      if (statusFilter !== "all" && st !== statusFilter) return false;
      if (!q) return true;
      return (
        item.name?.toLowerCase().includes(q) ||
        item.phone?.toLowerCase().includes(q) ||
        item.email?.toLowerCase().includes(q) ||
        getProgramLabel(item).toLowerCase().includes(q) ||
        item.message?.toLowerCase().includes(q)
      );
    });
  }, [callbacks, search, statusFilter]);

  return (
    <div className="p-2 sm:p-4 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0745F2]/10 text-[#0745F2] text-xs font-bold mb-2">
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Admissions &amp; Counseling Leads</span>
          </span>
          <h1 className="text-3xl font-extrabold text-[#0D133D] tracking-tight">
            Callback Requests
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            View, follow up, and track leads submitted from the landing page callback form.
          </p>
        </div>

        <Button
          variant="outline"
          onClick={fetchCallbacks}
          disabled={loading}
          className="inline-flex items-center gap-2 border-slate-200 bg-white hover:bg-slate-50 text-[#0D133D] cursor-pointer self-start md:self-auto"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </Button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Total Callbacks",
            value: stats.total,
            icon: PhoneCall,
            tone: "text-[#0745F2] bg-blue-50 border-blue-200/70",
          },
          {
            label: "Pending Follow-up",
            value: stats.pending,
            icon: Clock,
            tone: "text-amber-600 bg-amber-50 border-amber-200/70",
          },
          {
            label: "Contacted",
            value: stats.contacted,
            icon: UserCheck,
            tone: "text-indigo-600 bg-indigo-50 border-indigo-200/70",
          },
          {
            label: "Resolved",
            value: stats.resolved,
            icon: CheckCircle2,
            tone: "text-emerald-600 bg-emerald-50 border-emerald-200/70",
          },
        ].map(({ label, value, icon: Icon, tone }) => (
          <Card
            key={label}
            className="rounded-2xl border border-slate-200/90 bg-white shadow-xs"
          >
            <CardContent className="p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-slate-500">{label}</p>
                <p className="text-2xl font-extrabold text-[#0D133D] mt-1">
                  {value}
                </p>
              </div>
              <div
                className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${tone}`}
              >
                <Icon className="w-5 h-5" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search + Status Filter Controls */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "all", label: "All", count: stats.total },
            { id: "pending", label: "Pending", count: stats.pending },
            { id: "contacted", label: "Contacted", count: stats.contacted },
            { id: "resolved", label: "Resolved", count: stats.resolved },
          ].map((tab) => {
            const active = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                  active
                    ? "bg-[#0745F2] text-white border-[#0745F2] shadow-sm"
                    : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                    active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <Input
            placeholder="Search name, phone, program..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-white border-slate-200 h-10 rounded-xl"
          />
        </div>
      </div>

      {/* Data Table */}
      <Card className="bg-white border border-slate-200/90 shadow-sm rounded-2xl overflow-hidden">
        <CardContent className="p-0">
          {loading ? (
            <div className="p-14 text-center text-sm font-medium text-slate-500">
              Loading callback requests...
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50/80 border-b border-slate-200/80">
                    <TableHead className="font-bold text-[#0D133D]">Applicant</TableHead>
                    <TableHead className="font-bold text-[#0D133D]">Mobile</TableHead>
                    <TableHead className="font-bold text-[#0D133D]">Interested Program</TableHead>
                    <TableHead className="font-bold text-[#0D133D]">Status</TableHead>
                    <TableHead className="font-bold text-[#0D133D]">Submitted</TableHead>
                    <TableHead className="text-right pr-6 font-bold text-[#0D133D]">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((item) => {
                    const st = item.status || "pending";
                    const meta = STATUS_META[st] || STATUS_META.pending;
                    const displayEmail = getDisplayEmail(item.email);
                    const program = getProgramLabel(item);

                    return (
                      <TableRow key={item._id} className="hover:bg-slate-50/70">
                        <TableCell className="py-4">
                          <div className="font-bold text-[#0D133D]">{item.name}</div>
                          {displayEmail ? (
                            <div className="text-xs text-slate-500">{displayEmail}</div>
                          ) : (
                            <div className="text-xs text-slate-400">No email provided</div>
                          )}
                        </TableCell>

                        <TableCell>
                          {item.phone ? (
                            <a
                              href={`tel:${item.phone.replace(/[^0-9+]/g, "")}`}
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0745F2] hover:underline"
                            >
                              <Phone className="w-3.5 h-3.5" />
                              <span>{item.phone}</span>
                            </a>
                          ) : (
                            <span className="text-xs text-slate-400">—</span>
                          )}
                        </TableCell>

                        <TableCell className="max-w-[260px]">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 text-[#0D133D] border border-blue-200/70 text-xs font-semibold truncate max-w-full">
                            <BookOpen className="w-3 h-3 text-[#0745F2] shrink-0" />
                            <span className="truncate">{program}</span>
                          </span>
                        </TableCell>

                        <TableCell>
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${meta.badge}`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${meta.dot}`} />
                            <span>{meta.label}</span>
                          </span>
                        </TableCell>

                        <TableCell className="text-xs text-slate-500 whitespace-nowrap">
                          {item.createdAt
                            ? new Date(item.createdAt).toLocaleString()
                            : "—"}
                        </TableCell>

                        <TableCell className="text-right pr-6 space-x-2 whitespace-nowrap">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openModal(item)}
                            className="border-blue-200 text-[#0745F2] hover:bg-blue-50 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5 mr-1" />
                            Details
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => setDeleteTarget(item)}
                            className="cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}

                  {filtered.length === 0 && (
                    <TableRow>
                      <TableCell
                        colSpan={6}
                        className="text-center py-16 text-slate-500 text-sm"
                      >
                        No callback requests match the current filter.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Details & Follow-Up Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              className="bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-xl w-full overflow-hidden"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-gradient-to-r from-[#021982] to-[#0745F2] text-white p-6 flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-wider font-bold text-[#FFE066]">
                    Callback Lead Details
                  </p>
                  <h2 className="text-xl font-extrabold mt-0.5">
                    {selectedItem.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="p-1.5 rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <p className="text-[11px] font-bold uppercase text-slate-400">
                      Phone Number
                    </p>
                    {selectedItem.phone ? (
                      <a
                        href={`tel:${selectedItem.phone.replace(/[^0-9+]/g, "")}`}
                        className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-[#0745F2] hover:underline"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>{selectedItem.phone}</span>
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-slate-500 mt-1">
                        Not provided
                      </p>
                    )}
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <p className="text-[11px] font-bold uppercase text-slate-400">
                      Email Address
                    </p>
                    {getDisplayEmail(selectedItem.email) ? (
                      <a
                        href={`mailto:${selectedItem.email}`}
                        className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D133D] hover:text-[#0745F2] truncate max-w-full"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#0745F2] shrink-0" />
                        <span className="truncate">{selectedItem.email}</span>
                      </a>
                    ) : (
                      <p className="text-sm text-slate-400 mt-1">Not provided</p>
                    )}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200/70 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase text-[#0745F2]">
                      Interested Program
                    </p>
                    <p className="text-sm font-bold text-[#0D133D] mt-0.5">
                      {getProgramLabel(selectedItem)}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[11px] font-bold uppercase text-slate-400 flex items-center justify-end gap-1">
                      <Calendar className="w-3 h-3" /> Submitted
                    </p>
                    <p className="text-xs font-medium text-slate-600 mt-0.5">
                      {selectedItem.createdAt
                        ? new Date(selectedItem.createdAt).toLocaleString()
                        : "—"}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase text-slate-500 mb-1.5 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-[#0745F2]" />
                    <span>Message / Remarks</span>
                  </p>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-sm text-slate-700 whitespace-pre-line">
                    {selectedItem.message}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="advisor-notes"
                    className="block text-xs font-bold uppercase text-slate-500 mb-1.5"
                  >
                    Advisor Follow-up Notes
                  </label>
                  <textarea
                    id="advisor-notes"
                    rows={2}
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                    placeholder="Record call outcome, preferred batch, or next follow-up date..."
                    className="w-full rounded-xl border border-slate-200 p-3 text-sm text-[#0D133D] focus:outline-none focus:ring-2 focus:ring-[#0745F2]/20 focus:border-[#0745F2]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                  <div className="flex flex-wrap items-center gap-2">
                    {["pending", "contacted", "resolved"].map((st) => {
                      const active = (selectedItem.status || "pending") === st;
                      return (
                        <button
                          key={st}
                          type="button"
                          disabled={savingUpdate}
                          onClick={() =>
                            handleUpdate(selectedItem._id, st, notesDraft)
                          }
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize border transition cursor-pointer ${
                            active
                              ? "bg-[#0745F2] text-white border-[#0745F2]"
                              : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                          }`}
                        >
                          {st}
                        </button>
                      );
                    })}
                  </div>

                  <Button
                    type="button"
                    disabled={savingUpdate}
                    onClick={() =>
                      handleUpdate(selectedItem._id, undefined, notesDraft)
                    }
                    className="bg-[#0D133D] hover:bg-[#0745F2] text-white text-xs font-bold cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5 mr-1.5" />
                    Save Notes
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteTarget && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDeleteTarget(null)}
          >
            <motion.div
              className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full text-center space-y-4"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-extrabold text-[#0D133D]">
                Delete Callback Request?
              </h3>
              <p className="text-sm text-slate-600">
                Remove callback lead from <strong>{deleteTarget.name}</strong>? This action cannot be undone.
              </p>
              <div className="flex items-center justify-center gap-3 pt-2">
                <Button
                  variant="outline"
                  onClick={() => setDeleteTarget(null)}
                  className="cursor-pointer"
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  disabled={deleting}
                  onClick={handleDelete}
                  className="cursor-pointer"
                >
                  {deleting ? "Deleting..." : "Delete"}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
