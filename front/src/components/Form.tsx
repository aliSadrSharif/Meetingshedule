import { Suspense, lazy, useEffect, useMemo, useRef } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Controller,
  FormProvider,
  useForm,
  useWatch,
  type FieldError,
} from "react-hook-form";
import { meetingSchema, type MeetingFormValues } from "../schema/meeting";
import { formatIranPhone } from "@/lib/helpers";
import type { MeetingCreateInput } from "@/schema/apiTypes";
import { useCreateMeeting } from "@/api/hooks/useCreateMeeting";
import { useUpdateMeeting } from "@/api/hooks/useUpdateMeeting";
import { useMeeting } from "@/api/hooks/useMeeting";
import { useContactMethods } from "@/api/hooks/useContactMethods";
import { Button } from "./ui/button";
import Field from "./Field";
import { useNavigate } from "react-router";
import Layout from "@/layout/Layout";

const ModalDate = lazy(() =>
  import("./ModalDate").then((m) => ({ default: m.ModalDate }))
);
const ModalContact = lazy(() =>
  import("./ModalContact").then((m) => ({ default: m.ModalContact }))
);

const inputClass =
  "rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200";

type FormProps = {
  meetingId?: string;
};

export default function Form({ meetingId }: FormProps) {
  const navigate = useNavigate();

  const isEdit = Boolean(meetingId);

  const { data: meeting } = useMeeting(meetingId);
  const { data: contactMethods } = useContactMethods();

  const methods = useForm<MeetingFormValues>({
    resolver: zodResolver(meetingSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      contactMethod: "",
      contactMethodLabel: "",
      contactValue: "",
      scheduleDate: "",
      scheduleTime: "",
      purpose: "",
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    control,
    watch,
    formState: { errors, isSubmitting, isValid },
  } = methods;

  const firstName = useWatch({ control, name: "firstName" });
  const lastName = useWatch({ control, name: "lastName" });

  const layoutName = useMemo(() => {
    const full = `${firstName || ""} ${lastName || ""}`.trim();
    return full || "Guest"; // هر فال‌بکی دوست داری
  }, [firstName, lastName]);

  const createMutation = useCreateMeeting();
  const updateMutation = useUpdateMeeting(meetingId || "");

  const contactMethodLabel = watch("contactMethodLabel");

  const contactConfig = useMemo(() => {
    const m = (contactMethodLabel || "").toLowerCase();
    return m.includes("email")
      ? { type: "email" as const, placeholder: "example@test.com" }
      : { type: "tel" as const, placeholder: "+98 912 111 1111" };
  }, [contactMethodLabel]);

  const submitDisabled =
    isSubmitting ||
    createMutation.isPending ||
    updateMutation.isPending ||
    !isValid;

  const hydratedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!isEdit) return;
    if (!meeting) return;

    const label =
      contactMethods?.find(
        (c) => String(c.id) === String(meeting.contactMethod)
      )?.label || "";

    const key = `${meeting.id}-${label}`;
    if (hydratedRef.current === key) return;
    hydratedRef.current = key;

    const isEmail = label.toLowerCase().includes("email");

    reset({
      firstName: meeting.firstName || "",
      lastName: meeting.lastName || "",
      email: meeting.email || "",
      contactMethod: String(meeting.contactMethod ?? ""),
      contactMethodLabel: label,
      contactValue: isEmail
        ? meeting.contactValue || ""
        : formatIranPhone(meeting.contactValue || ""),
      scheduleDate: meeting.scheduleDate || "",
      scheduleTime: String(meeting.scheduleTime ?? ""),
      purpose: meeting.purpose || "",
    });
  }, [isEdit, meeting, contactMethods, reset]);

  const onSubmit = async (v: MeetingFormValues) => {
    const isEmail = (v.contactMethodLabel || "")
      .toLowerCase()
      .includes("email");

    const payload: MeetingCreateInput = {
      firstName: v.firstName,
      lastName: v.lastName,
      email: v.email,
      contactMethod: Number(v.contactMethod),
      scheduleTime: Number(v.scheduleTime),
      contactValue: isEmail
        ? v.contactValue
        : v.contactValue.replace(/[\s-]/g, ""),
      scheduleDate: v.scheduleDate,
      purpose: v.purpose || "",
    };

    if (!isEdit) {
      const created = await createMutation.mutateAsync(payload);
      reset();
      navigate(`/status/${created.id}`, { replace: true });
      return;
    }

    const updated = await updateMutation.mutateAsync(payload);
    navigate(`/status/${updated.id}`, { replace: true });
  };

  const errorMessage =
    (createMutation.isError && createMutation.error instanceof Error
      ? createMutation.error.message
      : "") ||
    (updateMutation.isError && updateMutation.error instanceof Error
      ? updateMutation.error.message
      : "");

  return (
    <Layout name={layoutName}>
      <FormProvider {...methods}>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex w-full h-fit justify-between pt-3 md:pt-0 flex-col gap-4"
        >
          <div className="flex items-center justify-between">
            <header className="flex flex-col gap-1">
              <p className="text-xl font-semibold text-gray-900">
                {isEdit
                  ? "Edit your meeting details."
                  : "Enter your details to confirm your meeting time."}
              </p>
              <p className="text-sm text-gray-500">
                {isEdit
                  ? "Update and save your changes."
                  : "We’ll notify the agent right away."}
              </p>
            </header>
          </div>

          {(createMutation.isError || updateMutation.isError) && (
            <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              Something went wrong. {errorMessage}
            </div>
          )}

          <div className="flex overflow-y-auto w-full flex-col gap-4">
            <Field label="First name" error={errors.firstName}>
              <input
                type="text"
                {...register("firstName")}
                className={inputClass}
                placeholder="Enter your First name"
              />
            </Field>

            <Field label="Last name" error={errors.lastName}>
              <input
                type="text"
                {...register("lastName")}
                className={inputClass}
                placeholder="Enter your last name"
              />
            </Field>

            <Field label="Email" error={errors.email}>
              <input
                type="email"
                {...register("email")}
                className={inputClass}
                placeholder="Enter your email"
              />
            </Field>

            <Field label="Preferred Contact Method" error={errors.contactValue}>
              <div
                className="rounded-md flex justify-between border border-gray-300 px-3 py-1 text-sm text-gray-500
              focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-200"
              >
                <Controller
                  name="contactValue"
                  control={control}
                  render={({ field }) => (
                    <input
                      type={contactConfig.type}
                      value={field.value || ""}
                      placeholder={contactConfig.placeholder}
                      className="text-sm text-gray-900 outline-none flex-1"
                      onChange={(e) =>
                        field.onChange(
                          contactConfig.type === "tel"
                            ? formatIranPhone(e.target.value)
                            : e.target.value
                        )
                      }
                    />
                  )}
                />

                <Suspense fallback={null}>
                  <ModalContact />
                </Suspense>
              </div>
            </Field>

            <Field
              label="Date & Time"
              error={
                (errors.scheduleDate || errors.scheduleTime) as
                  | FieldError
                  | undefined
              }
            >
              <Suspense fallback={null}>
                <ModalDate />
              </Suspense>
            </Field>

            <Field
              label="Purpose of Meeting (max - 250 chars)"
              error={errors.purpose}
            >
              <textarea
                rows={3}
                {...register("purpose")}
                className={`${inputClass} h-20 md:h-11`}
                placeholder="Enter your purpose"
              />
            </Field>
          </div>

          <Button
            type="submit"
            disabled={submitDisabled}
            className="mt-2 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 hover:cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isEdit ? "Save Changes" : "Submit Request"}
          </Button>
        </form>
      </FormProvider>
    </Layout>
  );
}
