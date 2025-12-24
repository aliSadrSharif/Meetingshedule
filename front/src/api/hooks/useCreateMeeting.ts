import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createMeeting } from "../meetings";
import { queryKeys } from "../queryKeys";
import type { Meeting } from "@/schema/apiTypes";

export function useCreateMeeting() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createMeeting,
    onSuccess: (created: Meeting) => {
      // مهم: کش meeting/{id} را پر کن تا ادیت از سرور نخواند
      queryClient.setQueryData(queryKeys.meeting(created.id), created);

      // اگر بعدا لیست meetings داشتی:
      // queryClient.invalidateQueries({ queryKey: queryKeys.meetings });
    },
  });
}
