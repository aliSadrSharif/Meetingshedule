import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "../queryKeys";
import { getMeetingById } from "../meetings";

export function useMeeting(id: number | string | undefined) {
  return useQuery({
    queryKey: id ? queryKeys.meeting(id) : ["meeting", "disabled"],
    queryFn: () => {
      if (id === undefined) throw new Error("Meeting id is required");
      return getMeetingById(id);
    },
    enabled: id !== undefined,
    staleTime: 1000 * 60 * 10, // 10 min
    gcTime: 1000 * 60 * 60, // 1 hour
    refetchOnWindowFocus: false,
  });
}
