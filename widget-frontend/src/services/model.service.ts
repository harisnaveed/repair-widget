import api from "../lib/axios";

import type {
  ModelItem,
  ApiResponse,
} from "../types";

export const getModels = async (
  deviceId: string,
  brandId: string,
): Promise<ModelItem[]> => {
  const response = await api.get<ApiResponse<ModelItem[]>>(
    `/models/${deviceId}/${brandId}`,
  );

  return response.data.data ?? [];
};