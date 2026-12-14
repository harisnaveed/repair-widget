export interface RepairData {
  deviceId: string | null;
  device: string | null;
  brandId: string | null;
  brand: string | null;
  modelId: string | null;
  model: string | null;
  issues: string[];
}

export interface ContactDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

export interface DeviceItem {
  _id: string;
  name: string;
  slug: string;
  icon?: string;
  description?: string;
  status: "active" | "inactive";
  order: number;
}

export interface BrandItem {
  _id: string;
  name: string;
  slug: string;
  icon?: string;
  description?: string;
  status: "active" | "inactive";
  order: number;
}

export interface ModelItem {
  _id: string;
  name: string;
  slug: string;
  icon?: string;
  description?: string;
  status: "active" | "inactive";
  order: number;
}

export interface IssueItem {
  _id: string;
  name: string;
  slug: string;
  icon?: string;
  description?: string;
  status: "active" | "inactive";
  order: number;
}

// API response
export interface ApiResponse<T> {
  success: boolean;
  count: number;
  data: T;
}
