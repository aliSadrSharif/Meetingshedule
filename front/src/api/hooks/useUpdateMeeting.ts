import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateMeeting } from "../meetings";
import { queryKeys } from "../queryKeys";
import type { Meeting, MeetingUpdateInput } from "@/schema/apiTypes";

export function useUpdateMeeting(id: number | string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: MeetingUpdateInput) => updateMeeting(id, payload),
    onSuccess: (updated: Meeting) => {
      queryClient.setQueryData(queryKeys.meeting(updated.id), updated);
      // اگر لیست هم داشتی:
      // queryClient.invalidateQueries({ queryKey: queryKeys.meetings });
    },
  });
}
