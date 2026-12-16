import express from "express";
import session from "express-session";
import MongoStore from "connect-mongo";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import dotenv from "dotenv";
import pageRoutes from "./routes/pageRoutes.js";
import apiDeviceRoutes from "./routes/api/devices.js";
import apiBrandRoutes from "./routes/api/brands.js";
import apiModelRoutes from "./routes/api/models.js";
import apiIssueRoutes from "./routes/api/issues.js";
import leadRoutes from "./routes/leadRoutes.js";

dotenv.config();

const app = express();

const corsOptions = {
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};

// 1. Recreate __filename and __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 2. Configure EJS view engine and views folder (inside src)
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// 3. Serve static files from the public folder (at project root)
app.use(express.static(path.join(__dirname, "../public")));

// 4. Standard middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    name: "repair_widget.sid",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: process.env.MONGODB_URI,
      collectionName: "sessions",
      ttl: 60 * 60 * 24, // 1 day
    }),
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24, // 1 day
    },
  }),
);

// 5. Routes
app.use("/api/devices", apiDeviceRoutes);
app.use("/api/brands", apiBrandRoutes);
app.use("/api/models", apiModelRoutes);
app.use("/api/issues", apiIssueRoutes);
app.use("/api/leads", leadRoutes);

app.use("/", pageRoutes);

export default app;
