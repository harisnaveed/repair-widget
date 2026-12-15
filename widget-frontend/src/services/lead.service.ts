import api from "../lib/axios";

export interface LeadPayload {
  deviceId: string | null;
  device: string | null;
  brandId: string | null;
  brand: string | null;
  modelId: string | null;
  model: string | null;
  issues: string[];
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

export const submitLeadRequest = async (payload: LeadPayload) => {
  const response = await api.post("/leads", payload);
  return response.data;
};
