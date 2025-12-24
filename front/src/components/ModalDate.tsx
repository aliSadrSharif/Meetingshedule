import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ChevronDown } from "lucide-react";
import { Calendar } from "./ui/calendar";
import { useMemo, useState } from "react";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useFormContext } from "react-hook-form";
import type { MeetingFormValues } from "../schema/meeting";

// ---- helpers ----

// "03:00 pm" -> {h,m} in 24h
const parse12h = (s: string) => {
  const [hhmm, ap] = s.trim().split(" ");
  const [hhStr, mmStr] = hhmm.split(":");
  let h = parseInt(hhStr, 10);
  const m = parseInt(mmStr, 10);

  const isPM = ap.toLowerCase() === "pm";
  if (h === 12) h = isPM ? 12 : 0;
  else h = isPM ? h + 12 : h;

  return { h, m };
};

const buildStartEnd = (d: Date, range: string) => {
  const [startStr, endStr] = range.split(" - ");

  const startParts = parse12h(startStr);
  const endParts = parse12h(endStr);

  const start = new Date(d);
  start.setHours(startParts.h, startParts.m, 0, 0);

  const end = new Date(d);
  end.setHours(endParts.h, endParts.m, 0, 0);

  return { start, end };
};

// Label: "Sun, Jan 5 · 3 PM – 4 PM"
const formatLogLabel = (d?: Date, range?: string) => {
  if (!d || !range) return "";

  const { start, end } = buildStartEnd(d, range);

  const dayFmt = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(start);

  const timeFmt = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    hour12: true,
  });

  return `${dayFmt} · ${timeFmt.format(start)} – ${timeFmt.format(end)}`;
};

const formatDate = (d?: Date) => {
  if (!d) return "";
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "long",
  }).format(d);
};

const timeSlots = [
  { id: "1", value: "03:00 pm - 04:00 pm" },
  { id: "2", value: "04:00 pm - 05:00 pm" },
  { id: "3", value: "08:00 pm - 09:00 pm" },
];

const formatTimeLabel = (value: string) => {
  const [start, end] = value.split(" - ");
  const formatHour = (t: string) => parseInt(t.split(":")[0], 10);
  const period = start.includes("pm") ? "pm" : "am";
  return `${formatHour(start)}-${formatHour(end)} ${period}`;
};

// برای ذخیره داخل فرم (string) یک فرمت ثابت می‌دیم: "YYYY-MM-DD"
const toYMD = (d: Date) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

export function ModalDate() {
  const { setValue, watch } = useFormContext<MeetingFormValues>();

  // مقادیر داخل فرم
  const formDate = watch("date"); // string: "YYYY-MM-DD"
  const formTime = watch("time"); // string: "03:00 pm - 04:00 pm"

  // state های UI داخل مودال
  const [pickedDate, setPickedDate] = useState<Date | undefined>(() => {
    if (!formDate) return undefined;
    // "YYYY-MM-DD" -> Date
    const [y, m, d] = formDate.split("-").map(Number);
    return new Date(y, m - 1, d);
  });

  const [pickedTime, setPickedTime] = useState<string>(() => formTime || "");

  const dateResult = useMemo(() => {
    return formatLogLabel(pickedDate, pickedTime);
  }, [pickedDate, pickedTime]);

  const canChoose = Boolean(pickedDate) && Boolean(pickedTime);

  const commitToForm = () => {
    if (!pickedDate || !pickedTime) return;

    setValue("date", toYMD(pickedDate), {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });

    setValue("time", pickedTime, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  return (
    <Dialog>
      <div>
        <DialogTrigger className="w-full hover:cursor-pointer" type="button">
          <div className="rounded-md flex justify-between border border-gray-300 px-3 py-2 text-sm text-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200">
            {!dateResult ? "Select Date & Time" : dateResult}
            <ChevronDown />
          </div>
        </DialogTrigger>

        <DialogContent className="bg-white w-full">
          <DialogHeader className="items-start">
            <DialogTitle>Preferred Time</DialogTitle>
            <DialogDescription className="text-sm md:text-md">
              Select when you'd like the agent to get in touch.
            </DialogDescription>
          </DialogHeader>

          <Separator className="md:mt-0 mt-5" />

          <div className="md:h-full py-2 h-fit overflow-y-auto w-full flex flex-col md:flex-row">
            <Calendar
              mode="single"
              selected={pickedDate}
              onSelect={setPickedDate}
              className="md:h-full h-10/12 mx-auto overflow-y-auto w-10/12 md:w-7/12 md:min-h-80"
              classNames={{
                today: ``,
                selected: "text-white",
                chevron: `text-primary`,
              }}
              captionLayout="label"
            />

            <Separator orientation="vertical" className="hidden md:block" />
            <Separator className="md:hidden" />

            <div className="md:w-5/12 w-10/12 mx-auto overflow-y-auto h-5/12 md:h-full">
              <p className="w-full text-center py-4">
                {pickedDate
                  ? "free slots on " + formatDate(pickedDate)
                  : "Select Date & Time"}
              </p>

              <RadioGroup
                value={pickedTime}
                onValueChange={setPickedTime}
                className="grid md:grid-cols-1 p-2 grid-cols-2 gap-2"
              >
                {timeSlots.map((slot) => (
                  <div key={slot.id} className="md:w-2/3 md:mx-auto">
                    <RadioGroupItem
                      value={slot.value}
                      id={slot.id}
                      className="peer sr-only"
                    />

                    <label
                      htmlFor={slot.id}
                      className="
                        flex items-center justify-center gap-3 rounded-md border bg-white px-4 py-2
                        text-black cursor-pointer transition
                        hover:bg-muted
                        peer-data-[state=checked]:border-primary/30
                        peer-data-[state=checked]:ring-2
                        peer-data-[state=checked]:ring-offset-2
                        peer-data-[state=checked]:ring-primary/80
                      "
                    >
                      {formatTimeLabel(slot.value)}
                    </label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </div>

          <Separator className="hidden md:block" />

          <footer className="w-full flex justify-center">
            <DialogClose asChild>
              <Button
                type="button"
                className="md:w-60 w-full h-10"
                onClick={commitToForm}
                disabled={!canChoose}
              >
                choose
              </Button>
            </DialogClose>
          </footer>
        </DialogContent>
      </div>
    </Dialog>
  );
}
