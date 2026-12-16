import mongoose from "mongoose";

const settingSchema = new mongoose.Schema(
  {
    business_name: {
      type: String,
      required: [true, "Business name is required"],
      trim: true,
      default: "RepairWidget",
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
    },
    phone: {
      type: String,
      trim: true,
      default: "",
    },
    address: {
      type: String,
      trim: true,
      default: "",
    },
    map_link: {
      type: String,
      trim: true,
      default: "",
    },
    admin_notification_email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

const Setting = mongoose.model("Setting", settingSchema);

export default Setting;
