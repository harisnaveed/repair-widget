import { useQuery } from "@tanstack/react-query";
import { getIssues } from "../services/issue.service";

export const useIssues = (
  deviceId: string | null,
) => {
  return useQuery({
    queryKey: ["issues", deviceId],
    queryFn: () => getIssues(deviceId!),
    enabled: Boolean(deviceId),
  });
};
