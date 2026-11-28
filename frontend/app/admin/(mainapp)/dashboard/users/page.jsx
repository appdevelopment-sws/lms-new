"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAllUsers,
  setUserFilters,
  setUserPagination,
} from "@/lib/store/features/adminSlice";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getMediaUrl } from "@/app/utils/getAssetsUrl";
import { adminServices } from "@/services/admin/admin.service";

const AllUsers = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { users, usersStatus, usersError, pagination, summary, filters } =
    useSelector((s) => s.admin);

  const [localSearch, setLocalSearch] = useState(filters.search || "");

  // 🔥 AUTO SEARCH WITH DEBOUNCE
  useEffect(() => {
  const delay = setTimeout(() => {
    dispatch(setUserFilters({ search: localSearch }));
    dispatch(setUserPagination({ page: 1 }));
  }, 10); // 10ms delay

  return () => clearTimeout(delay);
}, [localSearch, dispatch]);

  // fetch whenever filters/pagination change
  useEffect(() => {
    dispatch(
      fetchAllUsers({
        page: pagination.page,
        limit: pagination.limit,
        search: filters.search,
        role: filters.role,
      })
    );
  }, [
    dispatch,
    pagination.page,
    pagination.limit,
    filters.search,
    filters.role,
  ]);

  const totalPages = useMemo(
    () => pagination.totalPages || 0,
    [pagination.totalPages]
  );

  /*const handleSearchSubmit = (e) => {
    e.preventDefault();
    dispatch(setUserFilters({ search: localSearch }));
    dispatch(setUserPagination({ page: 1 }));
  };*/

  const handleRoleChange = (value) => {
    dispatch(setUserFilters({ role: value === "all" ? "" : value }));
    dispatch(setUserPagination({ page: 1 }));
  };

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    dispatch(setUserPagination({ page }));
  };

  const handleDelete = async (id) => {
    const ok = window.confirm(
      "Delete this user? This action cannot be undone."
    );
    if (!ok) return;
    try {
      await adminServices.deleteUser(id);
      // refetch same page with current filters
      dispatch(
        fetchAllUsers({
          page: pagination.page,
          limit: pagination.limit,
          search: filters.search,
          role: filters.role,
        })
      );
    } catch (e) {
      alert(e?.response?.data?.message || "Failed to delete user");
    }
  };

  // EDIT USER MODAL STATE
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    phone: "",
    roleName: "user",
    isVerified: true,
    password: "",
  });
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateError, setUpdateError] = useState("");

  const handleOpenEdit = (user) => {
    setEditingUser(user);
    setEditForm({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      roleName: user.role?.name || "user",
      isVerified: Boolean(user.isVerified),
      password: "",
    });
    setUpdateError("");
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingUser?._id) return;
    try {
      setIsUpdating(true);
      setUpdateError("");
      const payload = {
        name: editForm.name.trim(),
        email: editForm.email.trim(),
        phone: editForm.phone.trim(),
        roleName: editForm.roleName,
        isVerified: editForm.isVerified,
      };
      if (editForm.password && editForm.password.trim()) {
        payload.password = editForm.password.trim();
      }

      await adminServices.updateUser(editingUser._id, payload);
      setEditingUser(null);
      // refetch users
      dispatch(
        fetchAllUsers({
          page: pagination.page,
          limit: pagination.limit,
          search: filters.search,
          role: filters.role,
        })
      );
    } catch (err) {
      setUpdateError(err?.response?.data?.message || "Failed to update user");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4 gap-4">
        <h1 className="text-2xl font-semibold">Users</h1>
        <div className="flex-1" />
        <form
          //onSubmit={handleSearchSubmit}
          className="flex items-center gap-2 max-w-md w-full"
        >
          <Input
            placeholder="Search by name or email..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
          />
          <Select
            onValueChange={handleRoleChange}
            value={filters.role || "all"}
          >
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Filter role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All roles</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="instructor">Instructor</SelectItem>
              <SelectItem value="user">User</SelectItem>
            </SelectContent>
          </Select>
          <Button type="button">Search</Button>
        </form>
        <Button asChild>
          <Link href="/admin/dashboard/users/add-user">Add User</Link>
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Total</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">
            {summary.totalUsers || 0}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Admins</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">
            {summary.byRole?.admin || 0}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Instructors</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">
            {summary.byRole?.instructor || 0}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Users</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">
            {summary.byRole?.user || 0}
          </CardContent>
        </Card>
      </div>

      {usersStatus === "loading" && <div>Loading users...</div>}
      {usersStatus === "failed" && (
        <div className="text-red-600">
          {usersError || "Failed to load users"}
        </div>
      )}

      {usersStatus === "succeeded" && (
        <Table>
          <TableCaption>List of all users and their roles.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Verified</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((u) => (
              <TableRow key={u._id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback>
                        {u.name
                          ?.split(" ")
                          ?.map((n) => n[0])
                          .join("") || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{u.name}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {u.email}
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">{u.role?.name || "-"}</Badge>
                </TableCell>
                <TableCell>
                  {u.isVerified ? (
                    <Badge className="bg-green-600 hover:bg-green-600">
                      Verified
                    </Badge>
                  ) : (
                    <Badge className="bg-gray-400 hover:bg-gray-400">
                      Pending
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="text-right space-x-2">
                  <Button 
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      router.push(`/admin/dashboard/users/view/${u._id}`)}>
                      View
                  </Button>
                  <Button 
                    size="sm"
                    variant="secondary"
                    onClick={() => handleOpenEdit(u)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(u._id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {/* Pagination Controls */}
      {usersStatus === "succeeded" && totalPages > 1 && (
        <div className="flex items-center justify-between mt-4">
          <div className="text-sm text-muted-foreground">
            Page {pagination.page} of {totalPages}
          </div>
          <div className="space-x-2">
            <Button
              variant="outline"
              onClick={() => goToPage(pagination.page - 1)}
              disabled={pagination.page <= 1}
            >
              Prev
            </Button>
            <Button
              variant="outline"
              onClick={() => goToPage(pagination.page + 1)}
              disabled={pagination.page >= totalPages}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* EDIT USER DIALOG MODAL */}
      <Dialog open={Boolean(editingUser)} onOpenChange={(open) => !open && setEditingUser(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit User Profile</DialogTitle>
            <DialogDescription>
              Update user details, assign role, or reset password.
            </DialogDescription>
          </DialogHeader>

          {updateError && (
            <div className="text-red-600 text-sm p-2 bg-red-50 rounded">
              {updateError}
            </div>
          )}

          <form onSubmit={handleSaveEdit} className="space-y-4 py-2">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Full Name</label>
              <Input
                value={editForm.name}
                onChange={(e) => setEditForm((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Full Name"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Email Address</label>
              <Input
                type="email"
                value={editForm.email}
                onChange={(e) => setEditForm((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="Email Address"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Phone Number</label>
              <Input
                value={editForm.phone}
                onChange={(e) => setEditForm((prev) => ({ ...prev, phone: e.target.value }))}
                placeholder="Phone Number"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Role</label>
                <Select
                  value={editForm.roleName}
                  onValueChange={(val) => setEditForm((prev) => ({ ...prev, roleName: val }))}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select Role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="user">Student (User)</SelectItem>
                    <SelectItem value="instructor">Instructor</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Account Status</label>
                <Select
                  value={editForm.isVerified ? "verified" : "pending"}
                  onValueChange={(val) => setEditForm((prev) => ({ ...prev, isVerified: val === "verified" }))}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="verified">Verified</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                New Password <span className="text-gray-400 font-normal">(Leave blank to keep unchanged)</span>
              </label>
              <Input
                type="password"
                value={editForm.password}
                onChange={(e) => setEditForm((prev) => ({ ...prev, password: e.target.value }))}
                placeholder="Enter new password to reset"
              />
            </div>

            <DialogFooter className="pt-2">
              <Button type="button" variant="outline" onClick={() => setEditingUser(null)}>
                Cancel
              </Button>
              <Button type="submit" disabled={isUpdating}>
                {isUpdating ? "Saving..." : "Save Changes"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AllUsers;
