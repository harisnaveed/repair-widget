import api from "../lib/axios";

import type {
  IssueItem,
  ApiResponse,
} from "../types";

export const getIssues = async (
  deviceId: string,
): Promise<IssueItem[]> => {
  const response = await api.get<ApiResponse<IssueItem[]>>(
    `/issues/${deviceId}`,
  );

  return response.data.data ?? [];
};