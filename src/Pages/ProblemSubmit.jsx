import React, { useState, useRef } from "react";
import Navbar from "../components/Navbar";
import ComplaintMap from "../components/ComplaintMap";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  address: "",
  type: "Waste",
  title: "",
  description: "",
};

function ProblemSubmit() {
  const [form, setForm] = useState(initialForm);
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);
  const [location, setLocation] = useState(null); // ✅ new state for map
  const fileInputRef = useRef();

  // --- validation ---
  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Invalid email";
    if (!form.phone.trim()) errs.phone = "Phone is required";
    else if (!/^\+?[0-9\- ]{7,15}$/.test(form.phone))
      errs.phone = "Invalid phone number";
    if (!form.title.trim()) errs.title = "Problem title is required";
    if (
      !form.type ||
      !["Waste", "Water leakage", "Road broken", "Electric wires"].includes(
        form.type
      )
    )
      errs.type = "Please select a valid problem type";
    if (!form.description.trim())
      errs.description = "Please describe the problem";
    if (!location)
      errs.location = "Please select a location on the map"; // ✅ new
    if (file) {
      const allowed = ["image/png", "image/jpeg", "image/jpg", "application/pdf"];
      if (!allowed.includes(file.type)) errs.file = "Allowed: PNG, JPG, PDF";
      if (file.size > 5 * 1024 * 1024) errs.file = "File must be <= 5MB";
    }
    return errs;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleFile(e) {
    const f = e.target.files[0];
    setFile(f || null);
    setErrors((prev) => ({ ...prev, file: undefined }));
    if (f) {
      if (f.type.startsWith("image/")) {
        const url = URL.createObjectURL(f);
        setFilePreview(url);
      } else {
        setFilePreview(null);
      }
    } else {
      setFilePreview(null);
    }
  }

  function resetForm() {
    setForm(initialForm);
    setFile(null);
    setFilePreview(null);
    setErrors({});
    setLocation(null); // ✅ clear map
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleSubmit(e) {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length) return;
    setSubmitting(true);

    const submissions = JSON.parse(localStorage.getItem("submissions") || "[]");
    const newSubmission = {
      id: Date.now(),
      ...form,
      location, // ✅ add location
      fileName: file ? file.name : null,
      fileType: file ? file.type : null,
      createdAt: new Date().toISOString(),
    };
    submissions.unshift(newSubmission);
    localStorage.setItem("submissions", JSON.stringify(submissions));

    setTimeout(() => {
      setSubmitting(false);
      setSuccess(newSubmission);
      resetForm();
      if (filePreview) {
        URL.revokeObjectURL(filePreview);
      }
    }, 700);
  }

  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4">Public Problem Submission</h2>

        {success && (
          <div className="bg-green-50 border border-green-200 p-4 rounded mb-4">
            <strong className="text-green-700">Submitted!</strong>
            <p className="text-sm text-gray-700">
              Your problem (ID: {success.id}) has been recorded.
            </p>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-4 bg-white p-6 rounded shadow"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col">
              <span className="text-sm font-medium">Full name *</span>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="mt-1 p-2 border rounded"
              />
              {errors.name && <small className="text-red-600">{errors.name}</small>}
            </label>

            <label className="flex flex-col">
              <span className="text-sm font-medium">Email *</span>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                className="mt-1 p-2 border rounded"
              />
              {errors.email && <small className="text-red-600">{errors.email}</small>}
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col">
              <span className="text-sm font-medium">Phone *</span>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="mt-1 p-2 border rounded"
              />
              {errors.phone && <small className="text-red-600">{errors.phone}</small>}
            </label>

            <label className="flex flex-col">
              <span className="text-sm font-medium">Address</span>
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                className="mt-1 p-2 border rounded"
              />
            </label>
          </div>

          <label className="flex flex-col">
            <span className="text-sm font-medium">Problem title *</span>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className="mt-1 p-2 border rounded"
            />
            {errors.title && <small className="text-red-600">{errors.title}</small>}
          </label>

          <label className="flex flex-col">
            <span className="text-sm font-medium">Type of problem *</span>
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              className="mt-1 p-2 border rounded"
            >
              <option>Waste</option>
              <option>Water leakage</option>
              <option>Road broken</option>
              <option>Electric wires</option>
            </select>
            {errors.type && <small className="text-red-600">{errors.type}</small>}
          </label>

          <label className="flex flex-col">
            <span className="text-sm font-medium">Detailed description *</span>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={6}
              className="mt-1 p-2 border rounded"
            />
            {errors.description && (
              <small className="text-red-600">{errors.description}</small>
            )}
          </label>

          {/* ✅ Map Section */}
          <div>
            <span className="text-sm font-medium">Select Location on Map *</span>
            <ComplaintMap onLocationSelect={setLocation} />
            {errors.location && (
              <small className="text-red-600">{errors.location}</small>
            )}
            {location && (
              <p className="text-sm text-green-700 mt-2">
                📍 Selected: {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
              </p>
            )}
          </div>

          <label className="flex flex-col">
            <span className="text-sm font-medium">
              Attach photo / document (optional, PNG/JPG/PDF, max 5MB)
            </span>
            <input ref={fileInputRef} type="file" onChange={handleFile} className="mt-2" />
            {errors.file && <small className="text-red-600">{errors.file}</small>}
          </label>

          {filePreview && (
            <div className="border p-2 rounded">
              <img src={filePreview} alt="preview" className="max-h-48 object-contain" />
            </div>
          )}

          <div className="flex items-center space-x-3">
            <button
              type="submit"
              disabled={submitting}
              className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-60"
            >
              {submitting ? "Submitting..." : "Submit Problem"}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="px-4 py-2 border rounded"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default ProblemSubmit;
