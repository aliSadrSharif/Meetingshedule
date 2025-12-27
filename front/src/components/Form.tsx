import { Suspense, lazy, useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Controller,
  FormProvider,
  useForm,
  type FieldError,
} from "react-hook-form";
import { meetingSchema, type MeetingFormValues } from "../schema/meeting";
import { formatIranPhone } from "@/lib/helpers";
import type { MeetingCreateInput } from "@/schema/apiTypes";
import { useCreateMeeting } from "@/api/hooks/useCreateMeeting";
import { Button } from "./ui/button";
import Field from "./Field";

const ModalDate = lazy(() =>
  import("./ModalDate").then((m) => ({ default: m.ModalDate }))
);
const ModalContact = lazy(() =>
  import("./ModalContact").then((m) => ({ default: m.ModalContact }))
);

const inputClass =
  "rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200";

export default function Form() {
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

  const { mutateAsync, isPending, isError, error } = useCreateMeeting();

  const contactMethodLabel = watch("contactMethodLabel");

  const contactConfig = useMemo(() => {
    const m = (contactMethodLabel || "").toLowerCase();
    return m.includes("email")
      ? { type: "email" as const, placeholder: "example@test.com" }
      : { type: "tel" as const, placeholder: "+98 912 111 1111" };
  }, [contactMethodLabel]);

  const submitDisabled = isSubmitting || isPending || !isValid;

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

    await mutateAsync(payload);
    reset();
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-full h-fit justify-between pt-3 md:pt-0 flex-col gap-4"
      >
        <div className="flex items-center justify-between">
          <header className="flex flex-col gap-1">
            <p className="text-xl font-semibold text-gray-900">
              Enter your details to confirm your meeting time.
            </p>
            <p className="text-sm text-gray-500">
              We’ll notify the agent right away.
            </p>
          </header>
        </div>

        {isError && (
          <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            Something went wrong. {error instanceof Error ? error.message : ""}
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
          Submit Request
        </Button>
      </form>
    </FormProvider>
  );
}
