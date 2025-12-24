import { apiClient } from "./axios";
import type { ApiResponse, ScheduleTime } from "@/schema/apiTypes";

export async function getScheduleTimes() {
  const res = await apiClient.get<ApiResponse<ScheduleTime[]>>(
    "/api/schedule-times"
  );
  return res.data.data;
}
