import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { meetingSchema, type MeetingFormValues } from "../schema/meeting";
import { ModalDate } from "./ModalDate";
import { ModalContact } from "./ModalContact";
import { Controller } from "react-hook-form";
import { formatIranPhone } from "@/lib/helpers";
// import { useNavigate } from "react-router";

export default function Form() {
  // const navigate = useNavigate();

  const methods = useForm<MeetingFormValues>({
    resolver: zodResolver(meetingSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      contactMethod: "Email",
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
    formState: { errors, isSubmitting, isSubmitSuccessful, isValid },
  } = methods;

  const onSubmit = (values: MeetingFormValues) => {
    console.log("Meeting details", values);
    reset();
    // navigate("/status/:id", { replace: true });
  };
  const contactMethod = methods.watch("contactMethod");

  const contactConfig = (() => {
    const m = (contactMethod || "").toLowerCase();

    if (m.includes("email")) {
      return { type: "email" as const, placeholder: "example@test.com" };
    } else return { type: "tel" as const, placeholder: "+98 912 111 1111" };
  })();

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-full h-fit justify-between pt-3 md:pt-0 flex-col gap-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <p className="text-xl font-semibold text-gray-900">
              Enter your details to confirm your meeting time.
            </p>
            <p className="text-sm text-gray-500">
              We’ll notify the agent right away.
            </p>
          </div>

          {isSubmitSuccessful && (
            <span className="text-sm font-medium text-green-600">Saved</span>
          )}
        </div>

        <div className="flex overflow-y-auto w-full flex-col gap-4">
          <label className="flex flex-1 flex-col gap-2">
            <span className="text-sm font-medium text-gray-800">
              First name
            </span>
            <input
              type="text"
              {...register("firstName")}
              className="rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
              placeholder="Enter your First name"
            />
            {errors?.firstName && (
              <span className="text-xs text-red-600">
                {errors.firstName.message}
              </span>
            )}
          </label>

          <label className="flex flex-1 flex-col gap-2">
            <span className="text-sm font-medium text-gray-800">Last name</span>
            <input
              type="text"
              {...register("lastName")}
              className="rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
              placeholder="Enter your last name"
            />
            {errors.lastName && (
              <span className="text-xs text-red-600">
                {errors.lastName.message}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-gray-800">Email</span>
            <input
              type="email"
              {...register("email")}
              className="rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
              placeholder="Enter your email"
            />
            {errors.email && (
              <span className="text-xs text-red-600">
                {errors.email.message}
              </span>
            )}
          </label>

          <label className="flex flex-col flex-1 gap-2">
            <span className="text-sm font-medium text-gray-800">
              Preferred Contact Method
            </span>

            <div
              className="rounded-md flex justify-between border border-gray-300 px-3 py-1 text-sm text-gray-500
                focus-within:border-blue-500
                focus-within:ring-2
                focus-within:ring-blue-200
                "
            >
              <Controller
                name="contactValue"
                control={methods.control}
                render={({ field }) => (
                  <input
                    type={contactConfig.type}
                    value={field.value || ""}
                    placeholder={contactConfig.placeholder}
                    className="text-sm text-gray-900 outline-none flex-1"
                    onChange={(e) => {
                      if (contactConfig.type === "tel") {
                        field.onChange(formatIranPhone(e.target.value));
                      } else {
                        field.onChange(e.target.value);
                      }
                    }}
                  />
                )}
              />

              <ModalContact />
            </div>
            {errors.contactValue && (
              <span className="text-xs text-red-600">
                {errors.contactValue.message}
              </span>
            )}
          </label>

          <label className="flex flex-col flex-1 gap-2">
            <span className="text-sm font-medium text-gray-800">
              Date & Time
            </span>
            <ModalDate />
            {(errors.scheduleDate || errors.scheduleTime) && (
              <span className="text-xs text-red-600">
                {errors.scheduleDate?.message || errors.scheduleTime?.message}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-gray-800">
              Purpose of Meeting (max - 250 chars)
            </span>
            <textarea
              rows={3}
              {...register("purpose")}
              className="rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 h-20 md:h-11 focus:ring-blue-200"
              placeholder="Enter your purpose"
            />
            {errors.purpose && (
              <span className="text-xs text-red-600">
                {errors.purpose.message}
              </span>
            )}
          </label>
        </div>

        <button
          type="submit"
          disabled={isSubmitting || !isValid}
          className="mt-2 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 hover:cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Submitting..." : "Submit Request"}
        </button>
      </form>
    </FormProvider>
  );
}
