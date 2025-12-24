import { apiClient } from "./axios";
import type {
  ApiResponse,
  Meeting,
  MeetingCreateInput,
  MeetingUpdateInput,
} from "@/schema/apiTypes";

export async function getMeetingById(id: number | string) {
  const res = await apiClient.get<ApiResponse<Meeting>>(`/api/meetings/${id}`);
  return res.data.data;
}

export async function createMeeting(payload: MeetingCreateInput) {
  const res = await apiClient.post<ApiResponse<Meeting>>(
    "/api/meetings",
    payload
  );
  return res.data.data;
}

export async function updateMeeting(
  id: number | string,
  payload: MeetingUpdateInput
) {
  const res = await apiClient.put<ApiResponse<Meeting>>(
    `/api/meetings/${id}`,
    payload
  );
  return res.data.data;
}
