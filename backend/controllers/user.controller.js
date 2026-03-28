import { User } from "../models/user.model.js";

export const getUser = async (req, res) => {
  try {
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.status(200).json({ success: true, data: user, message: "User fetched successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: `Error fetching user: ${error.message}` });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ name: 1 });
    res.status(200).json({ success: true, data: users, message: "Users fetched successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: `Error fetching users: ${error.message}` });
  }
};

export const updateUser = async (req, res) => {
  try {
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    const data = req.body;
    // Never allow these fields to be updated via this endpoint
    delete data?.password;
    delete data?._id;
    delete data?.role;

    const user = await User.findByIdAndUpdate(userId, { $set: data }, { new: true }).select("-password");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.status(200).json({ success: true, data: user, message: "User updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: `Error updating user: ${error.message}` });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    const deleted = await User.findByIdAndDelete(userId);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.status(200).json({ success: true, data: deleted, message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: `Error deleting user: ${error.message}` });
  }
};
