// models/Complaint.js
import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  address: String,
  type: { type: String, enum: ["Waste","Road","Water","Electricity","Other"], default: "Other" },
  title: String,
  description: String,
  location: { lat: Number, lng: Number },
  imageUrl: String,
  status: { type: String, enum: ["submitted","in_progress","resolved","rejected"], default: "submitted" },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

export default mongoose.model("Complaint", complaintSchema);
