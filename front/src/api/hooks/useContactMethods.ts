import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "../queryKeys";
import { getContactMethods } from "../contactMethods";

export function useContactMethods() {
  return useQuery({
    queryKey: queryKeys.contactMethods,
    queryFn: getContactMethods,
    staleTime: 1000 * 60 * 60, // 1 hour
    gcTime: 1000 * 60 * 60 * 6, // 6 hour
  });
}
