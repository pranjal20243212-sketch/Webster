// controllers/complaint.controller.js
import Complaint from "../models/Complaint.js";

export async function createComplaint(req, res, next) {
  try {
    const data = req.body;
    if (req.file) data.imageUrl = `/uploads/${req.file.filename}`;
    const createdBy = req.user?.sub || null;
    const complaint = await Complaint.create({ ...data, createdBy });
    res.status(201).json(complaint);
  } catch (err) { next(err); }
}

export async function listComplaints(req, res, next) {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    res.json(complaints);
  } catch (err) { next(err); }
}

export async function updateStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const updated = await Complaint.findByIdAndUpdate(id, { status }, { new: true });
    res.json(updated);
  } catch (err) { next(err); }
}
