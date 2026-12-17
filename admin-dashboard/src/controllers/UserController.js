import {
  fetchUsers,
  createUser,
  updateUser,
  toggleUserStatus,
  deleteUser,
} from "../services/userService.js";

export const getUsers = async (req, res) => {
  try {
    const users = await fetchUsers();
    const firstUserId = users[0]?._id?.toString() ?? "";

    res.render("users/all-users", {
      users,
      firstUserId,
      successMsg: req.query.success || "",
      errorMsg: req.query.error || "",
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).render("users/all-users", {
      users: [],
      firstUserId: "",
      successMsg: "",
      errorMsg: "Failed to load users.",
    });
  }
};

export const addUser = async (req, res) => {
  try {
    await createUser(req.body);
    res.redirect("/users?success=" + encodeURIComponent("User created successfully."));
  } catch (error) {
    console.error("Error creating user:", error);
    res.redirect("/users?error=" + encodeURIComponent(error.message || "Failed to create user."));
  }
};

export const editUser = async (req, res) => {
  try {
    await updateUser(req.params.id, req.body);
    res.redirect("/users?success=" + encodeURIComponent("User updated successfully."));
  } catch (error) {
    console.error("Error updating user:", error);
    res.redirect("/users?error=" + encodeURIComponent(error.message || "Failed to update user."));
  }
};

export const toggleStatus = async (req, res) => {
  try {
    const user = await toggleUserStatus(req.params.id);
    res.status(200).json({
      success: true,
      status: user.status,
    });
  } catch (error) {
    console.error("Error toggling user status:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to toggle status",
    });
  }
};

export const removeUser = async (req, res) => {
  try {
    await deleteUser(req.params.id);
    res.redirect("/users?success=" + encodeURIComponent("User deleted successfully."));
  } catch (error) {
    console.error("Error deleting user:", error);
    res.redirect("/users?error=" + encodeURIComponent(error.message || "Failed to delete user."));
  }
};
