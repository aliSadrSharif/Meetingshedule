export type ApiResponse<T> = {
  data: T;
};

export type ContactMethod = {
  id: number;
  label: string;
  icon: string;
};

export type ScheduleTime = {
  id: number;
  label: string;
};

export type Meeting = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  contactMethod: number | string;
  contactValue: string;
  scheduleTime: number | string;
  scheduleDate: string;
  purpose: string;
  createdAt: string;
  updatedAt: string;
};

export type MeetingCreateInput = Pick<
  Meeting,
  | "firstName"
  | "lastName"
  | "email"
  | "contactMethod"
  | "contactValue"
  | "scheduleTime"
  | "scheduleDate"
  | "purpose"
>;

export type MeetingUpdateInput = MeetingCreateInput;
