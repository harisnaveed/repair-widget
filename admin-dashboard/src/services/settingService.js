import Setting from "../models/Setting.js";

/**
 * Fetch the singleton settings document, creating a default one if none exists.
 */
export const fetchSettings = async () => {
  let settings = await Setting.findOne();

  if (!settings) {
    settings = await Setting.create({});
  }

  return settings;
};

/**
 * Update the singleton settings document with whitelisted fields.
 */
export const updateSettingsData = async (payload) => {
  const allowedFields = [
    "business_name",
    "email",
    "phone",
    "address",
    "map_link",
    "admin_notification_email",
  ];

  const updates = {};
  for (const field of allowedFields) {
    if (payload[field] !== undefined) {
      updates[field] =
        typeof payload[field] === "string" ? payload[field].trim() : payload[field];
    }
  }

  const existing = await Setting.findOne();

  if (!existing) {
    return await Setting.create(updates);
  }

  return await Setting.findByIdAndUpdate(existing._id, updates, {
    new: true,
    runValidators: true,
  });
};
