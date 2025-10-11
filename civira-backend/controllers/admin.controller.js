// controllers/admin.controller.js
// Example: admin can list all users
import User from "../models/User.js";

export async function listUsers(req, res) {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}
