"use client";

import React, { useState, useEffect } from "react";
import { adminServices } from "@/services/admin/admin.service";

export default function ClassWiseStudents() {
  const [selectedClass, setSelectedClass] = useState("");
  const [classesList, setClassesList] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await adminServices.getAllClasses();
        if (res?.data) {
          setClassesList(res.data);
        }
      } catch (err) {
        console.error("Error fetching classes:", err);
      }
    };
    fetchClasses();
  }, []);

  const handleClassChange = async (e) => {
    const classId = e.target.value;
    setSelectedClass(classId);

    if (!classId) {
      setStudents([]);
      return;
    }

    try {
      setLoading(true);
      const studentRes = await adminServices.getstudentsByClass(classId);
      setStudents(studentRes.data || []);
    } catch (error) {
      console.error("Error:", error);
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Class / Course Wise Students</h1>

      {/* Dynamic Dropdown */}
      <div className="mb-6 flex items-center gap-4">
        <select
          value={selectedClass}
          onChange={handleClassChange}
          className="border p-2.5 rounded-lg w-72 bg-white text-sm shadow-sm"
        >
          <option value="">-- Select Class / Stream --</option>
          {classesList.map((cls) => (
            <option key={cls._id} value={cls._id}>
              {cls.className} {cls.section ? `(Sec ${cls.section})` : ""}
            </option>
          ))}
        </select>
        {loading && <span className="text-sm text-gray-500">Loading students...</span>}
      </div>

      {/* Students Table */}
      {students.length > 0 && (
        <div className="bg-white shadow rounded p-4">
          <table className="min-w-full border">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">Admission No</th>
                <th className="border p-2">Name</th>
                <th className="border p-2">Email</th>
                <th className="border p-2">Mobile no.</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id}>
                  <td className="border p-2">
                    {student.admissionNumber}
                  </td>
                  <td className="border p-2">
                    {student.firstName} {student.lastName}
                  </td>
                  <td className="border p-2">
                    {student.email}
                  </td>
                   <td className="border p-2">
                    {student.phone}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedClass && students.length === 0 && (
        <p className="text-gray-500">No students found</p>
      )}
    </div>
  );
}