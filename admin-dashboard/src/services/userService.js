import bcrypt from "bcrypt";
import User from "../models/User.js";

/**
 * Fetch all users sorted oldest first (so the primary admin is first).
 */
export const fetchUsers = async () => {
  return await User.find().sort({ createdAt: 1 });
};

/**
 * Create a new user.
 */
export const createUser = async ({ name, email, password, role, status }) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  return await User.create({
    name,
    email,
    password: hashedPassword,
    role: role || "Staff",
    status: status || "active",
  });
};

/**
 * Update an existing user.
 */
export const updateUser = async (id, { name, email, role, status, password }) => {
  const updateData = { name, email, role, status };
  if (password && password.trim() !== "") {
    updateData.password = await bcrypt.hash(password, 10);
  }
  return await User.findByIdAndUpdate(id, updateData, {
    returnDocument: "after",
    runValidators: true,
  });
};

/**
 * Toggle user status between active and inactive.
 */
export const toggleUserStatus = async (id) => {
  const user = await User.findById(id);
  if (!user) throw new Error("User not found");
  user.status = user.status === "active" ? "inactive" : "active";
  await user.save();
  return user;
};

/**
 * Delete a user (prevents deleting the first/primary admin user).
 */
export const deleteUser = async (id) => {
  const firstUser = await User.findOne().sort({ createdAt: 1 });
  if (firstUser && String(firstUser._id) === String(id)) {
    throw new Error("Primary admin user cannot be deleted.");
  }
  return await User.findByIdAndDelete(id);
};
