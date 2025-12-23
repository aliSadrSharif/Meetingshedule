import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { meetingSchema, type MeetingFormValues } from "../schema/meeting";

export default function Form() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<MeetingFormValues>({
    resolver: zodResolver(meetingSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      date: "",
      time: "",
      notes: "",
    },
  });

  const onSubmit = (values: MeetingFormValues) => {
    // Replace with real API call when ready
    console.log("Meeting details", values);
    reset(values);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full flex-col gap-4 rounded-lg bg-white p-6 shadow-sm"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xl font-semibold text-gray-900">Schedule a time</p>
          <p className="text-sm text-gray-500">
            Share your details and preferred slot.
          </p>
        </div>
        {isSubmitSuccessful && (
          <span className="text-sm font-medium text-green-600">Saved</span>
        )}
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:gap-4">
        <label className="flex flex-1 flex-col gap-2">
          <span className="text-sm font-medium text-gray-800">First name</span>
          <input
            type="text"
            {...register("firstName")}
            className="rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            placeholder="Jane"
            autoComplete="given-name"
          />
          {errors.firstName && (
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
            placeholder="Cooper"
            autoComplete="family-name"
          />
          {errors.lastName && (
            <span className="text-xs text-red-600">
              {errors.lastName.message}
            </span>
          )}
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium text-gray-800">Email</span>
        <input
          type="email"
          {...register("email")}
          className="rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          placeholder="jane@example.com"
          autoComplete="email"
        />
        {errors.email && (
          <span className="text-xs text-red-600">{errors.email.message}</span>
        )}
      </label>

      <div className="flex flex-col gap-3 md:flex-row md:gap-4">
        <label className="flex flex-1 flex-col gap-2">
          <span className="text-sm font-medium text-gray-800">Date</span>
          <input
            type="date"
            {...register("date")}
            className="rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
          {errors.date && (
            <span className="text-xs text-red-600">{errors.date.message}</span>
          )}
        </label>

        <label className="flex flex-1 flex-col gap-2">
          <span className="text-sm font-medium text-gray-800">Time</span>
          <input
            type="time"
            {...register("time")}
            className="rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
          {errors.time && (
            <span className="text-xs text-red-600">{errors.time.message}</span>
          )}
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium text-gray-800">Notes</span>
        <textarea
          rows={3}
          {...register("notes")}
          className="rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          placeholder="Anything we should prepare beforehand?"
        />
        {errors.notes && (
          <span className="text-xs text-red-600">{errors.notes.message}</span>
        )}
      </label>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Submitting..." : "Schedule meeting"}
      </button>
    </form>
  );
}
