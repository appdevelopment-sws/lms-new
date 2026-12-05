"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteCourse,
  getAllCoursesForPublisher,
  togglePublishCourse,
} from "@/lib/store/features/courseSlice";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from "next/link";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import { courseService } from "@/services/course.service";
import { Plus, RefreshCw } from "lucide-react";

export default function CourseManagerList({
  basePath = "/admin/dashboard/courses",
}) {
  const dispatch = useDispatch();
  const { courses, pagination, status, error } = useSelector(
    (state) => state.course
  );

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [togglingId, setTogglingId] = useState(null);

  // Meeting modal state
  const [activeCourseId, setActiveCourseId] = useState(null);
  const [meetingTitle, setMeetingTitle] = useState("");
  const [meetingUrl, setMeetingUrl] = useState("");
  const [meetingDescription, setMeetingDescription] = useState("");
  const [meetingDateTime, setMeetingDateTime] = useState("");

  const resetMeetingForm = () => {
    setMeetingTitle("");
    setMeetingUrl("");
    setMeetingDescription("");
    setMeetingDateTime("");
  };

  const saveMeeting = async () => {
    if (!activeCourseId) return;
    if (!meetingTitle || !meetingUrl || !meetingDateTime) {
      toast.error("Please fill title, URL and date/time");
      return;
    }
    try {
      await courseService.addCourseMeeting(activeCourseId, {
        title: meetingTitle,
        url: meetingUrl,
        description: meetingDescription,
        scheduledAt: meetingDateTime,
      });
      toast.success("Meeting added");
      resetMeetingForm();
      setActiveCourseId(null);
    } catch (e) {
      toast.error(
        e?.response?.data?.message || e?.message || "Failed to add meeting"
      );
    }
  };

  const handleTogglePublish = async (course) => {
    try {
      setTogglingId(course._id);
      const res = await dispatch(togglePublishCourse(course._id)).unwrap();
      toast.success(res?.message || "Course visibility updated");
      dispatch(getAllCoursesForPublisher({ page, search: debouncedSearch }));
    } catch (err) {
      toast.error(typeof err === "string" ? err : "Failed to update visibility");
    } finally {
      setTogglingId(null);
    }
  };

  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 450);
    return () => clearTimeout(handler);
  }, [search]);

  useEffect(() => {
    dispatch(getAllCoursesForPublisher({ page, search: debouncedSearch }));
  }, [dispatch, page, debouncedSearch]);

  const totalEntries = pagination?.total || 0;
  const totalPages = pagination?.pages || 1;

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#0D133D]">Courses</h2>
          <p className="text-sm text-muted-foreground">
            Create, edit, publish, and manage courses and live meetings.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              dispatch(
                getAllCoursesForPublisher({ page, search: debouncedSearch })
              )
            }
            disabled={status === "loading"}
          >
            <RefreshCw
              className={`h-4 w-4 mr-2 ${
                status === "loading" ? "animate-spin" : ""
              }`}
            />
            Refresh
          </Button>
          <Link href={`${basePath}/add-course`}>
            <Button className="bg-[#0745F2] hover:bg-[#0535C4] text-white">
              <Plus className="h-4 w-4 mr-2" />
              Create New Course
            </Button>
          </Link>
        </div>
      </div>

      {/* Search */}
      <div className="flex justify-between items-center">
        <Input
          placeholder="Search courses by title..."
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
          className="w-full sm:w-72 bg-white"
        />
      </div>

      {/* Table */}
      <div className="rounded-xl border bg-white overflow-x-auto shadow-xs">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>#</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Enrollments</TableHead>
              <TableHead>Visibility</TableHead>
              <TableHead className="text-right pr-6">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {courses?.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-center py-12 text-muted-foreground"
                >
                  {status === "loading"
                    ? "Loading courses..."
                    : "No courses found. Click 'Create New Course' to add one."}
                </TableCell>
              </TableRow>
            ) : (
              courses?.map((course, idx) => (
                <TableRow key={course._id}>
                  <TableCell>{(page - 1) * 10 + idx + 1}</TableCell>
                  <TableCell className="font-semibold text-[#0D133D]">
                    <div>{course.title}</div>
                    {course.instructorName && (
                      <div className="text-xs font-normal text-muted-foreground">
                        By {course.instructorName}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    {typeof course.category === "object"
                      ? course.category?.name || "—"
                      : course.category || "—"}
                  </TableCell>
                  <TableCell>
                    {course.isFree || course.price === 0
                      ? "Free"
                      : `₹${course.price}`}
                  </TableCell>
                  <TableCell>{course.enrolledNumbers ?? 0}</TableCell>
                  <TableCell>
                    <button
                      type="button"
                      disabled={togglingId === course._id}
                      onClick={() => handleTogglePublish(course)}
                      title="Click to toggle publish status"
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer transition ${
                        course.visibility === "Published"
                          ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {togglingId === course._id
                        ? "Updating..."
                        : course.visibility}
                    </button>
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <div className="inline-flex flex-wrap justify-end gap-2">
                      <Link href={`${basePath}/edit-course/${course._id}`}>
                        <Button variant="default" size="sm">
                          Edit
                        </Button>
                      </Link>

                      <Link href={`${basePath}/meetings/${course._id}`}>
                        <Button variant="outline" size="sm">
                          Meetings
                        </Button>
                      </Link>

                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setActiveCourseId(course._id);
                              resetMeetingForm();
                            }}
                          >
                            Add Meeting
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Add Meeting</AlertDialogTitle>
                            <AlertDialogDescription>
                              Create a meeting for this course. Provide a title, URL
                              (Google Meet or any), description, and schedule time.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <div className="space-y-3">
                            <Input
                              placeholder="Meeting title"
                              value={meetingTitle}
                              onChange={(e) => setMeetingTitle(e.target.value)}
                            />
                            <Input
                              placeholder="Meeting URL (https://...)"
                              value={meetingUrl}
                              onChange={(e) => setMeetingUrl(e.target.value)}
                            />
                            <Textarea
                              placeholder="Description (optional)"
                              value={meetingDescription}
                              onChange={(e) =>
                                setMeetingDescription(e.target.value)
                              }
                            />
                            <div>
                              <label className="text-sm mb-1 block">
                                Schedule
                              </label>
                              <Input
                                type="datetime-local"
                                value={meetingDateTime}
                                onChange={(e) =>
                                  setMeetingDateTime(e.target.value)
                                }
                              />
                            </div>
                          </div>
                          <AlertDialogFooter>
                            <AlertDialogCancel
                              onClick={() => setActiveCourseId(null)}
                            >
                              Cancel
                            </AlertDialogCancel>
                            <AlertDialogAction onClick={saveMeeting}>
                              Save
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>

                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="destructive" size="sm">
                            Delete
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This action cannot be undone. This will permanently
                              delete the course{" "}
                              <span className="font-semibold">
                                {course.title}
                              </span>
                              .
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={async () => {
                                try {
                                  await dispatch(
                                    deleteCourse(course._id)
                                  ).unwrap();
                                  toast.success("Course deleted successfully");
                                } catch (err) {
                                  toast.error(err || "Failed to delete course");
                                }
                              }}
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {totalEntries > 0 && (
        <div className="flex flex-wrap justify-between items-center gap-3 mt-4 text-sm">
          <span className="text-muted-foreground">
            Showing {(page - 1) * 10 + 1} to{" "}
            {Math.min(page * 10, totalEntries)} of {totalEntries} entries
          </span>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Previous
            </Button>
            <span className="px-3 py-1 bg-[#0745F2] text-white rounded text-xs font-bold">
              {page}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
