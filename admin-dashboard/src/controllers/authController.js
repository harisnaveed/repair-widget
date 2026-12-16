import bcrypt from "bcrypt";
import User from "../models/User.js";

export const getLogin = (req, res) => {
  if (req.session?.userId) return res.redirect("/");
  res.render("auth/login", { error: null });
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({
      email: email?.toLowerCase().trim(),
    }).select("+password");

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res
        .status(401)
        .render("auth/login", { error: "Invalid email or password" });
    }

    if (user.status !== "active" || user.role !== "admin") {
      return res.status(403).render("auth/login", { error: "Access denied" });
    }

    req.session.regenerate((err) => {
      if (err)
        return res.status(500).render("auth/login", { error: "Session error" });

      req.session.userId = user._id.toString();
      req.session.save((saveErr) => {
        if (saveErr)
          return res
            .status(500)
            .render("auth/login", { error: "Session save failed" });
        res.redirect("/");
      });
    });
  } catch (err) {
    console.error(err);
    res.status(500).render("auth/login", { error: "Login failed" });
  }
};

export const logoutUser = (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("repair_widget.sid");
    res.redirect("/login");
  });
};
