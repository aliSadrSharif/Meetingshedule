import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "../queryKeys";
import { getScheduleTimes } from "../scheduleTimes";

export function useScheduleTimes() {
  return useQuery({
    queryKey: queryKeys.scheduleTimes,
    queryFn: getScheduleTimes,
    staleTime: 1000 * 60 * 60, // 1 hour
    gcTime: 1000 * 60 * 60 * 6, // 6 hour
  });
}
