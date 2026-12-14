import { useQuery } from "@tanstack/react-query";
import { getModels } from "../services/model.service";

export const useModels = (
  deviceId: string | null,
  brandId: string | null,
) => {
  return useQuery({
    queryKey: ["models", deviceId, brandId],
    queryFn: () => getModels(deviceId!, brandId!),
    enabled: Boolean(deviceId && brandId),
  });
};
