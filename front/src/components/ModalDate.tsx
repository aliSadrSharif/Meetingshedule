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
import { useState } from "react";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

// 1) پارس کردن "03:00 pm - 04:00 pm" به ساعت/دقیقه و am/pm
const parse12h = (s: string) => {
  // نمونه s: "03:00 pm"
  const [hhmm, ap] = s.trim().split(" ");
  const [hhStr, mmStr] = hhmm.split(":");
  let h = parseInt(hhStr, 10);
  const m = parseInt(mmStr, 10);

  const isPM = ap.toLowerCase() === "pm";
  // 12am => 0 ، 12pm => 12
  if (h === 12) h = isPM ? 12 : 0;
  else h = isPM ? h + 12 : h;

  return { h, m };
};

const buildStartEnd = (d: Date, range: string) => {
  // range: "03:00 pm - 04:00 pm"
  const [startStr, endStr] = range.split(" - ");

  const startParts = parse12h(startStr);
  const endParts = parse12h(endStr);

  const start = new Date(d);
  start.setHours(startParts.h, startParts.m, 0, 0);

  const end = new Date(d);
  end.setHours(endParts.h, endParts.m, 0, 0);

  return { start, end };
};

// 2) فرمت خروجی نهایی: "Sun, Jan 5 · 3 PM – 4 PM"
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

  // "3 PM" و "4 PM"
  const startT = timeFmt.format(start);
  const endT = timeFmt.format(end);

  return `${dayFmt} · ${startT} – ${endT}`;
};

const formatDate = (d?: Date) => {
  //free slots on ...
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
  // "03:00 pm - 04:00 pm" → "3-4 pm"
  const [start, end] = value.split(" - ");

  const formatHour = (t: string) => parseInt(t.split(":")[0], 10);

  const period = start.includes("pm") ? "pm" : "am";

  return `${formatHour(start)}-${formatHour(end)} ${period}`;
};

export function ModalDate() {
  const [date, setDate] = useState<Date | undefined>();
  const [time, setTime] = useState<string | undefined>("");
  const dateResult = formatLogLabel(date, time);
  console.log(dateResult);

  return (
    <Dialog>
      <div>
        <DialogTrigger className="w-full hover:cursor-pointer">
          <div className="rounded-md flex justify-between border border-gray-300 px-3 py-2 text-sm text-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200">
            {!dateResult ? "Select Date & Time" : dateResult}
            <ChevronDown />
          </div>
        </DialogTrigger>
        <DialogContent className=" bg-white w-full">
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
              selected={date}
              onSelect={setDate}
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
                {date
                  ? "free slots on " + formatDate(date)
                  : "Select Date & Time"}
              </p>
              <RadioGroup
                value={time}
                onValueChange={setTime}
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
              <Button className="md:w-60 w-full h-10">choose</Button>
            </DialogClose>
          </footer>
        </DialogContent>
      </div>
    </Dialog>
  );
}
