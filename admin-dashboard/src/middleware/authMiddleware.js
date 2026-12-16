import User from "../models/User.js";

export const isAuthenticated = async (req, res, next) => {
  try {
    if (!req.session?.userId) {
      return res.redirect("/login");
    }

    const user = await User.findById(req.session.userId);
    if (!user || user.status !== "active" || user.role !== "admin") {
      return req.session.destroy(() => {
        res.clearCookie("repair_widget.sid");
        res.redirect("/login");
      });
    }

    req.user = user;
    res.locals.user = user; // makes `user` available in all EJS views
    next();
  } catch (err) {
    next(err);
  }
};
