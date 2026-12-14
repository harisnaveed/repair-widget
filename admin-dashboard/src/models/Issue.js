import mongoose from "mongoose";
import slugify from "slugify";

const issueSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Issue name is required"],
      trim: true,
    },
    slug: {
      type: String,
      lowercase: true,
      trim: true,
    },
    icon: {
      type: String,
      default: "bi-tools",
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    device: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Device",
      required: [true, "Device reference is required"],
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

// Prevent duplicate issues for the same device
issueSchema.index({ device: 1, slug: 1 }, { unique: true });

// Auto-generate slug from name if not provided
issueSchema.pre("save", function () {
  if (this.isModified("name") || !this.slug) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
});

const Issue = mongoose.model("Issue", issueSchema);

export default Issue;
