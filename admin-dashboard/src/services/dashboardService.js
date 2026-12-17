import Device from "../models/Device.js";
import Brand from "../models/Brand.js";
import Model from "../models/Model.js";
import Issue from "../models/Issue.js";
import Lead from "../models/Lead.js";

/**
 * Resolve { start, end } Date range from a preset or custom startDate/endDate.
 */
const resolveDateRange = (preset, startDate, endDate) => {
  const now = new Date();
  const startOfDay = (d) =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0, 0);
  const endOfDay = (d) =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999);

  if (preset === "today") {
    return { start: startOfDay(now), end: endOfDay(now) };
  }
  if (preset === "yesterday") {
    const d = new Date(now);
    d.setDate(d.getDate() - 1);
    return { start: startOfDay(d), end: endOfDay(d) };
  }
  if (preset === "tomorrow") {
    const d = new Date(now);
    d.setDate(d.getDate() + 1);
    return { start: startOfDay(d), end: endOfDay(d) };
  }
  if (preset === "week") {
    const d = new Date(now);
    d.setDate(d.getDate() - d.getDay());
    return { start: startOfDay(d), end: endOfDay(now) };
  }
  if (preset === "month") {
    const start = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
    return { start, end: endOfDay(now) };
  }
  if (preset === "year") {
    const start = new Date(now.getFullYear(), 0, 1, 0, 0, 0, 0);
    return { start, end: endOfDay(now) };
  }
  if (preset === "custom" && (startDate || endDate)) {
    return {
      start: startDate ? startOfDay(new Date(startDate)) : null,
      end: endDate ? endOfDay(new Date(endDate)) : null,
    };
  }
  return { start: null, end: null };
};

/**
 * Fetch live counts, chart series, recent leads, and device breakdown.
 */
export const getDashboardStats = async ({
  preset = "all",
  startDate = "",
  endDate = "",
} = {}) => {
  const { start, end } = resolveDateRange(preset, startDate, endDate);

  const leadFilter = {};
  if (start || end) {
    leadFilter.createdAt = {};
    if (start) leadFilter.createdAt.$gte = start;
    if (end) leadFilter.createdAt.$lte = end;
  }

  const [
    totalDevices,
    totalBrands,
    totalModels,
    totalIssues,
    totalLeads,
    recentLeads,
    leadsByDevice,
    chartAgg,
  ] = await Promise.all([
    Device.countDocuments(),
    Brand.countDocuments(),
    Model.countDocuments(),
    Issue.countDocuments(),
    Lead.countDocuments(leadFilter),
    Lead.find(leadFilter).sort({ createdAt: -1 }).limit(5),
    Lead.aggregate([
      { $match: leadFilter },
      { $group: { _id: "$device", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 4 },
    ]),
    Lead.aggregate([
      { $match: leadFilter },
      {
        $group: {
          _id: {
            $dateToString: {
              format: preset === "year" ? "%Y-%m" : "%Y-%m-%d",
              date: "$createdAt",
            },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
      { $limit: 31 },
    ]),
  ]);

  return {
    stats: {
      totalDevices,
      totalBrands,
      totalModels,
      totalIssues,
      totalLeads,
    },
    recentLeads,
    leadsByDevice,
    chartData: {
      labels: chartAgg.map((item) => item._id),
      counts: chartAgg.map((item) => item.count),
    },
    filters: {
      preset,
      startDate,
      endDate,
    },
  };
};
