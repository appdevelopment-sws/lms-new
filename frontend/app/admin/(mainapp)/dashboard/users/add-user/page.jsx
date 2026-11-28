"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { adminServices } from "@/services/admin/admin.service";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const AddUsers = () => {
  const router = useRouter();

  const [availableClasses, setAvailableClasses] = useState([]);
  const [isCustomCourse, setIsCustomCourse] = useState(false);
  const [customCourseName, setCustomCourseName] = useState("");

  const [form, setForm] = useState({
    roleName: "user",

    // Admin / Instructor
    name: "",
    email: "",
    password: "",
    phone: "",

    // Student Fields
    firstName: "",
    lastName: "",
    fatherName: "",
    motherName: "",
    parentPhone: "",
    dateOfBirth: "",
    gender: "",
    address: "",
    category: "",
    course: "",
    photo: null,
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch all existing classes from database on mount
  React.useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await adminServices.getAllClasses();
        if (res?.data) {
          setAvailableClasses(res.data);
        }
      } catch (err) {
        console.error("Failed to fetch classes:", err);
      }
    };
    fetchClasses();
  }, []);

  /* HANDLE CHANGE */
  const onChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "photo") {
      setForm((prev) => ({ ...prev, photo: files[0] }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  /* HANDLE SUBMIT */
  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      if (form.roleName === "user") {
        const finalCourse = isCustomCourse ? customCourseName.trim() : form.course;
        if (!finalCourse) {
          setError("Please select or enter a class/course");
          setSubmitting(false);
          return;
        }

        const formData = new FormData();

        Object.keys(form).forEach((key) => {
          if (key === "course") {
            formData.append("course", finalCourse);
          } else if (form[key]) {
            formData.append(key, form[key]);
          }
        });

        const res = await adminServices.createStudent(formData);
        setSuccess(res?.data?.message || "Student created successfully");

      } else {
        const payload = {
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
          phone: form.phone.trim(),
          roleName: form.roleName,
        };

        const res = await adminServices.createUser(payload);
        setSuccess(res?.data?.message || "User created successfully");
      }

      setTimeout(() => {
        router.push("/admin/dashboard/users");
      }, 800);

    } catch (err) {
      setError(err?.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-6">
      <Card className="max-w-3xl mx-auto shadow-xl rounded-2xl">
        <CardHeader>
          <CardTitle className="text-2xl">Create User</CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={onSubmit} className="space-y-5">

            {error && <div className="text-red-600 text-sm">{error}</div>}
            {success && <div className="text-green-600 text-sm">{success}</div>}

            {/* ROLE */}
            <div>
              <label className="block mb-1 text-sm font-medium">Role</label>
              <Select
                value={form.roleName}
                onValueChange={(value) =>
                  setForm((prev) => ({ ...prev, roleName: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="user">Student</SelectItem>
                  <SelectItem value="instructor">Instructor</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* STUDENT FORM */}
            {form.roleName === "user" ? (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <Input name="firstName" placeholder="First Name" onChange={onChange} required />
                  <Input name="lastName" placeholder="Last Name" onChange={onChange} required />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Input name="fatherName" placeholder="Father Name" onChange={onChange} />
                  <Input name="motherName" placeholder="Mother Name" onChange={onChange} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Input name="phone" placeholder="Student Phone" onChange={onChange} />
                  <Input name="parentPhone" placeholder="Parent Phone" onChange={onChange} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Input type="email" name="email" placeholder="Student Email (for LMS Login)" onChange={onChange} required />
                  <Input type="password" name="password" placeholder="Login Password (default: student@123)" onChange={onChange} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Input type="date" name="dateOfBirth" onChange={onChange} />

                  <Select
                    value={form.gender}
                    onValueChange={(value) =>
                      setForm((prev) => ({ ...prev, gender: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Input name="address" placeholder="Address" onChange={onChange} />

                <Select
                  value={form.category}
                  onValueChange={(value) =>
                    setForm((prev) => ({ ...prev, category: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General</SelectItem>
                    <SelectItem value="obc">OBC</SelectItem>
                    <SelectItem value="sc">SC</SelectItem>
                    <SelectItem value="st">ST</SelectItem>
                  </SelectContent>
                </Select>

                {/* CLASS / DEGREE SELECT */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-gray-700">Class / Degree / Stream</label>
                  <select
                    name="course"
                    value={isCustomCourse ? "custom" : form.course}
                    onChange={(e) => {
                      if (e.target.value === "custom") {
                        setIsCustomCourse(true);
                        setForm((prev) => ({ ...prev, course: "" }));
                      } else {
                        setIsCustomCourse(false);
                        onChange(e);
                      }
                    }}
                    className="input border rounded p-2 w-full text-sm"
                  >
                    <option value="">-- Select Class / Stream --</option>
                    
                    <optgroup label="College & Engineering Programs">
                      <option value="BCA">BCA (Bachelor of Computer Applications)</option>
                      <option value="B.Tech CSE">B.Tech Computer Science & Engg (CSE)</option>
                      <option value="B.Tech IT">B.Tech Information Technology</option>
                      <option value="MCA">MCA (Master of Computer Applications)</option>
                      <option value="B.Sc CS">B.Sc Computer Science / IT</option>
                      <option value="Diploma CS">Diploma / Polytechnic (CS/IT)</option>
                      <option value="BBA">BBA</option>
                    </optgroup>

                    <optgroup label="School & Board Batches">
                      <option value="Class 6">Class 6</option>
                      <option value="Class 7">Class 7</option>
                      <option value="Class 8">Class 8</option>
                      <option value="Class 9">Class 9</option>
                      <option value="Class 10">Class 10</option>
                      <option value="Class 11">Class 11 (Science / PCB / PCM)</option>
                      <option value="Class 12">Class 12 (Science / PCB / PCM)</option>
                    </optgroup>

                    <optgroup label="Competitive Entrance Batches">
                      <option value="NEET">Target NEET (Medical)</option>
                      <option value="JEE">Target JEE (Engineering)</option>
                    </optgroup>

                    {/* Dynamically list any other classes from database */}
                    {availableClasses.length > 0 && (
                      <optgroup label="Classes From Database">
                        {availableClasses.map((cls) => (
                          <option key={cls._id} value={cls.className}>
                            {cls.className} {cls.section ? `(Section ${cls.section})` : ""}
                          </option>
                        ))}
                      </optgroup>
                    )}

                    <option value="custom">➕ Other (Type Custom Degree / Stream)</option>
                  </select>

                  {isCustomCourse && (
                    <Input
                      placeholder="Enter custom class/degree (e.g. B.Tech AI & Data Science)"
                      value={customCourseName}
                      onChange={(e) => setCustomCourseName(e.target.value)}
                      required
                      className="mt-2"
                    />
                  )}
                </div>

                <Input type="file" name="photo" onChange={onChange} />
              </>
            ) : (
              <>
                <Input name="name" placeholder="Full Name" onChange={onChange} required />
                <Input type="email" name="email" placeholder="Email" onChange={onChange} required />
                <Input type="password" name="password" placeholder="Password" onChange={onChange} required />
                <Input name="phone" placeholder="Phone" onChange={onChange} />
              </>
            )}

            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? "Creating..." : "Create"}
            </Button>

          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddUsers;