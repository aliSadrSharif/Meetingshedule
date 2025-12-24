import { apiClient } from "./axios";
import type { ApiResponse, ContactMethod } from "@/schema/apiTypes";

export async function getContactMethods() {
  const res = await apiClient.get<ApiResponse<ContactMethod[]>>(
    "/api/contact-methods"
  );
  return res.data.data;
}
